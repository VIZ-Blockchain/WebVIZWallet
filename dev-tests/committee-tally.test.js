// node --test dev-tests/committee-tally.test.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../app.js'), 'utf8');
const start = source.indexOf('function fund_request_raw_amount(');
const end = source.indexOf('async function fund_request_voter_accounts(', start);
assert.ok(start >= 0 && end > start);
const api = {};
const { tally, votingPool } = vm.runInNewContext(
	source.slice(start, end) + '\n({tally:fund_request_tally, votingPool:fund_request_voting_pool})',
	{ viz: { api } },
);

const chain = { total_vesting_shares: '1000.000000 SHARES', total_vesting_fund: '500.000 VIZ' };
const properties = { committee_request_approve_min_percent: 2000 };
const accounts = new Map([
	['alice', {
		vesting_shares: '100.000000 SHARES',
		delegated_vesting_shares: '10.000000 SHARES',
		received_vesting_shares: '5.000000 SHARES',
	}],
	['bob', {
		vesting_shares: '80.000000 SHARES',
		delegated_vesting_shares: '0.000000 SHARES',
		received_vesting_shares: '0.000000 SHARES',
	}],
]);
const pool = { nav: 50000n, total_shares: 100n, deposits: new Map([['alice', 50n]]) };
const request = {
	required_amount_max: '1000.000 VIZ',
	required_amount_min: '0.000 VIZ',
	votes: [{ voter: 'alice', vote_percent: 10000 }, { voter: 'bob', vote_percent: -5000 }],
};

test('lazy pool contributes to voter weight and total eligible capital', () => {
	const result = tally(request, accounts, chain, properties, pool);
	assert.equal(result.weights.get('alice'), 145000000n);
	assert.equal(result.weights.get('bob'), 80000000n);
	assert.equal(result.participation_percent, 2045n);
	assert.equal(result.missing, 0n);
	assert.equal(result.payout, 466600n);
	const vestingOnly = tally(request, accounts, chain, properties, { ...pool, nav: 0n });
	assert.equal(vestingOnly.missing, 25000000n);
	assert.equal(vestingOnly.payout, 0n);
});

test('a pool claim truncates in VIZ before it is converted to SHARES', () => {
	const tinyPool = { nav: 5n, total_shares: 3n, deposits: new Map([['alice', 1n]]) };
	const result = tally(request, accounts, chain, properties, tinyPool);
	assert.equal(result.weights.get('alice'), 95002000n);
	assert.equal(result.missing, 25000000n);
});

test('minimum payout, negative support and no votes match the node gates', () => {
	const belowMin = tally({ ...request, required_amount_min: '466.601 VIZ' }, accounts, chain, properties, pool);
	assert.equal(belowMin.payout, 0n);
	const against = { ...request, votes: request.votes.map(vote => ({ ...vote, vote_percent: -10000 })) };
	assert.equal(tally(against, accounts, chain, properties, pool).payout, 0n);
	const empty = tally({ ...request, votes: [] }, accounts, chain, properties, pool);
	assert.equal(empty.missing, 220000000n);
	assert.equal(empty.payout, 0n);
	assert.throws(() => tally(request, new Map(), chain, properties, pool), /Invalid committee ballot/);
});

test('HF14 pool RPC distinguishes missing deposits from errors', async () => {
	api.getHardforkVersionAsync = async () => '4.4.0';
	api.getLazyPoolAsync = async () => ({
		total_shares: 100, free_balance: 10000, allocated_balance: 30000, leverage_fund_used: 10000,
		earned_balance: 99999,
	});
	api.getLazyDepositAsync = async name => {
		if (name === 'bob') throw new Error('No lazy deposit for account');
		return { shares: 50, principal: 1 };
	};
	const active = await votingPool(['alice', 'bob']);
	assert.equal(active.nav, 50000n);
	assert.equal(active.deposits.get('alice'), 50n);
	assert.equal(active.deposits.has('bob'), false);

	api.getLazyDepositAsync = async () => { throw new Error('RPC unavailable'); };
	await assert.rejects(votingPool(['alice']), /RPC unavailable/);
	api.getLazyPoolAsync = async () => { throw new Error('Lazy pool not initialized'); };
	assert.equal((await votingPool(['alice'])).nav, 0n);

	api.getHardforkVersionAsync = async () => '3.0.0';
	api.getLazyPoolAsync = async () => { throw new Error('Pre-HF14 pool was queried'); };
	assert.equal((await votingPool(['alice'])).nav, 0n);
});
