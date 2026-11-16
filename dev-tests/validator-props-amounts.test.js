// Проверка фильтра сумм на странице параметров валидатора (validator params).
// Берёт НАСТОЯЩИЙ текст функций из app.js — не копию, поэтому ловит и правку,
// и случай «функцию переименовали/не вызвали».
//
//   node dev-tests/validator-props-amounts.test.js        (из корня репозитория)
//
// Зачем: нода сравнивает ПОЛНЫЙ symbol актива, вместе с точностью
// (TOKEN_SYMBOL = VIZ/precision 3, SHARES_SYMBOL = SHARES/precision 6 в protocol/config.hpp).
// Запись "0.01 VIZ" уезжает в байты как amount=1 precision=2 — другой symbol — и голос
// валидатора отвергается, хотя число на вид нормальное. Кошелёк обязан писать суммы
// в точности символа, а негодное значение — не отправлять вовсе.
const fs=require('fs');
const path=require('path');
const root=path.join(__dirname,'..');
const src=fs.readFileSync(path.join(root,'app.js'),'utf8');

function sliceFn(name){
	const start=src.indexOf('function '+name+'(');
	if(start<0){ throw new Error('в app.js нет функции '+name); }
	let depth=0;
	for(let p=src.indexOf('{',start);p<src.length;p++){
		if('{'===src[p]){ depth++; }
		else if('}'===src[p]){ depth--; if(0===depth){ return src.slice(start,p+1); } }
	}
	throw new Error('не закрыта функция '+name);
}

let pass=0, fail=0;
function check(label,cond,extra){
	if(cond){ pass++; return; }
	fail++;
	console.log('  ✗ '+label+(typeof extra!=='undefined'?'  получили: '+extra:''));
}

// --- часть 1: чистые помощники -------------------------------------------------
const fnCtx={
	validator_props_captions:{account_creation_fee:'account_creation_fee',min_delegation:'min_delegation'},
	ltmp_arr:{validator_props_captions:{}},
};
const helpers=new Function('ctx','with(ctx){'+
	['validator_prop_caption','validator_props_symbol_precision','validator_prop_fix_asset','validator_prop_fix_int'].map(sliceFn).join('\n')+
	'\nfunction fast_str_replace(a,b,s){ return (""+s).split(a).join(b); }'+
	'; return {asset:validator_prop_fix_asset,int:validator_prop_fix_int,prec:validator_props_symbol_precision,caption:validator_prop_caption};}')(fnCtx);

check('0.01 → 0.010 VIZ', '0.010 VIZ'===helpers.asset('0.01','1.000 VIZ'), helpers.asset('0.01','1.000 VIZ'));
check('0.01 VIZ → 0.010 VIZ', '0.010 VIZ'===helpers.asset('0.01 VIZ','1.000 VIZ'), helpers.asset('0.01 VIZ','1.000 VIZ'));
check('1 → 1.000 VIZ', '1.000 VIZ'===helpers.asset('1','1.000 VIZ'), helpers.asset('1','1.000 VIZ'));
check('0.5 SHARES → 0.500000 SHARES', '0.500000 SHARES'===helpers.asset('0.5','500.000000 SHARES'), helpers.asset('0.5','500.000000 SHARES'));
check('чужая валюта отвергается', null===helpers.asset('0.5 BTC','1.000 VIZ'), helpers.asset('0.5 BTC','1.000 VIZ'));
check('пустая сумма отвергается', null===helpers.asset('','1.000 VIZ'), helpers.asset('','1.000 VIZ'));
check('дробь в целом поле отвергается', null===helpers.int('1.5'), helpers.int('1.5'));
check('1.0 в целом поле принимается', 1===helpers.int('1.0'), helpers.int('1.0'));
check('VIZ = 3 знака', 3===helpers.prec('VIZ'), helpers.prec('VIZ'));
check('SHARES = 6 знаков', 6===helpers.prec('SHARES'), helpers.prec('SHARES'));

// --- часть 2: что реально уходит в транзакцию ----------------------------------
function submit(propsObj,inputVals){
	const inputs=Object.assign({},inputVals);
	const el=(sel)=>{
		const m=/^input\[name="(.+)"\]$/.exec(sel);
		if(m){
			const name=m[1].replace(/^validator-set-props-/,'');
			const exists=Object.prototype.hasOwnProperty.call(inputs,name);
			return { length:exists?1:0, val(v){ if('undefined'===typeof v){ return inputs[name]; } inputs[name]=v; return this; } };
		}
		return { length:1, html(){return this;}, removeAttr(){return this;}, css(){return this;}, attr(){return this;}, addClass(){return this;} };
	};
	const page={ find: el };
	const sent=[];
	const ctx={
		validator_props_captions:{account_creation_fee:'account_creation_fee',min_delegation:'min_delegation',maximum_block_size:'maximum_block_size',bandwidth_reserve_percent:'bandwidth_reserve_percent'},
		validator_props_percent:['bandwidth_reserve_percent'],
		validator_props_hf13_defaults:{},
		ltmp_arr:{validator_set_props_success:'ok',validator_set_props_error:'err',validator_set_props_bad_value:'Проверьте значение поля:',validator_props_captions:{}},
		is_pm_section_field:()=>false,
		current_user:'tester',
		signing_key:()=>'KEY',
		escape_html:(s)=>''+s,
		fast_str_replace:(a,b,s)=>(''+s).split(a).join(b),
		ltmp:()=>'',
		viz:{
			api:{
				getValidatorByAccount:(acc,cb)=>cb(null,{props:JSON.parse(JSON.stringify(propsObj))}),
				getPmChainProperties:(cb)=>cb(null,null),
			},
			broadcast:{
				versionedChainPropertiesUpdate:(key,user,args,cb)=>{ sent.push(args); cb(null,{}); },
			},
		},
		$:(x)=>({ closest:()=>page }),
	};
	const code=['validator_prop_caption','validator_props_symbol_precision','validator_prop_fix_asset','validator_prop_fix_int','validator_set_props'].map(sliceFn).join('\n');
	new Function('ctx','with(ctx){'+code+'; return validator_set_props;}')(ctx)({});
	return {sent:sent,inputs:inputs};
}

let r=submit(
	{account_creation_fee:'1.000 VIZ',min_delegation:'1.000 VIZ',maximum_block_size:131072},
	{account_creation_fee:'1.5',min_delegation:'0.01',maximum_block_size:'131072'});
check('укороченные суммы: транзакция ушла', 1===r.sent.length, JSON.stringify(r.sent));
if(r.sent.length){
	check('account_creation_fee = 1.500 VIZ', '1.500 VIZ'===r.sent[0][1].account_creation_fee, r.sent[0][1].account_creation_fee);
	check('min_delegation = 0.010 VIZ', '0.010 VIZ'===r.sent[0][1].min_delegation, r.sent[0][1].min_delegation);
	check('maximum_block_size — числом', 131072===r.sent[0][1].maximum_block_size, r.sent[0][1].maximum_block_size);
	check('исправленное значение видно в форме', '0.010 VIZ'===r.inputs.min_delegation, r.inputs.min_delegation);
}

r=submit({min_delegation:'1.000 VIZ'},{min_delegation:''});
check('пустая сумма не отправляется', 0===r.sent.length, JSON.stringify(r.sent));

r=submit({maximum_block_size:131072},{maximum_block_size:'1.5'});
check('дробное значение в целом поле не отправляется', 0===r.sent.length, JSON.stringify(r.sent));

r=submit({bandwidth_reserve_percent:1000},{bandwidth_reserve_percent:'15%'});
check('проценты: 15% → 1500', 1===r.sent.length && 1500===r.sent[0][1].bandwidth_reserve_percent, r.sent.length?r.sent[0][1].bandwidth_reserve_percent:'нет');

r=submit({min_delegation:'2.000 VIZ'},{});
check('неотрисованное поле берёт значение цепи', 1===r.sent.length && '2.000 VIZ'===r.sent[0][1].min_delegation, r.sent.length?r.sent[0][1].min_delegation:'нет');

console.log((fail?'КРАСНО':'ЗЕЛЕНО')+': '+pass+' проверок, '+fail+' красных');
process.exit(fail?1:0);
