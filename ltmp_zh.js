var ltmp_zh_arr = {
	menu_preset:`
	<a class="menu-el color-green" data-href="/assets/">资产</a>
	<a class="menu-el color-orange" data-href="/dao/">DAO</a>
	<a class="menu-el color-red" data-href="/market/">市场</a>
	<a class="menu-el color-blue" data-href="/settings/" title="设置"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M2.213 14.06a9.945 9.945 0 0 1 0-4.12c1.11.13 2.08-.237 2.396-1.001.317-.765-.108-1.71-.986-2.403a9.945 9.945 0 0 1 2.913-2.913c.692.877 1.638 1.303 2.403.986.765-.317 1.132-1.286 1.001-2.396a9.945 9.945 0 0 1 4.12 0c-.13 1.11.237 2.08 1.001 2.396.765.317 1.71-.108 2.403-.986a9.945 9.945 0 0 1 2.913 2.913c-.877.692-1.303 1.638-.986 2.403.317.765 1.286 1.132 2.396 1.001a9.945 9.945 0 0 1 0 4.12c-1.11-.13-2.08.237-2.396 1.001-.317.765.108 1.71.986 2.403a9.945 9.945 0 0 1-2.913 2.913c-.692-.877-1.638-1.303-2.403-.986-.765.317-1.132 1.286-1.001 2.396a9.945 9.945 0 0 1-4.12 0c.13-1.11-.237-2.08-1.001-2.396-.765-.317-1.71.108-2.403.986a9.945 9.945 0 0 1-2.913-2.913c.877-.692 1.303-1.638.986-2.403-.317-.765-1.286-1.132-2.396-1.001zM4 12.21c1.1.305 2.007 1.002 2.457 2.086.449 1.085.3 2.22-.262 3.212.096.102.195.201.297.297.993-.562 2.127-.71 3.212-.262 1.084.45 1.781 1.357 2.086 2.457.14.004.28.004.42 0 .305-1.1 1.002-2.007 2.086-2.457 1.085-.449 2.22-.3 3.212.262.102-.096.201-.195.297-.297-.562-.993-.71-2.127-.262-3.212.45-1.084 1.357-1.781 2.457-2.086.004-.14.004-.28 0-.42-1.1-.305-2.007-1.002-2.457-2.086-.449-1.085-.3-2.22.262-3.212a7.935 7.935 0 0 0-.297-.297c-.993.562-2.127.71-3.212.262C13.212 6.007 12.515 5.1 12.21 4a7.935 7.935 0 0 0-.42 0c-.305 1.1-1.002 2.007-2.086 2.457-1.085.449-2.22.3-3.212-.262-.102.096-.201.195-.297.297.562.993.71 2.127.262 3.212C6.007 10.788 5.1 11.485 4 11.79c-.004.14-.004.28 0 .42zM12 15a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm0-2a1 1 0 1 0 0-2 1 1 0 0 0 0 2z"/></svg></a>
`,
	preset_view_index:`
		<div class="card">
			<div class="login">
				<p>无账户。</p>
				<input type="hidden" name="back" value="">
				<p>
					<label class="input-descr">
						<span class="input-caption">账户：</span>
						<input type="text" name="login" class="simple-rounded">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">主私钥：</span>
						<input type="password" name="master-key" class="simple-rounded">
						<span class="input-caption text-small grey captions">（可选 &mdash; 最高权限）</span>
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">活跃私钥：</span>
						<input type="password" name="active-key" class="simple-rounded">
						<span class="input-caption text-small grey captions">（必填）</span>
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">常规私钥：</span>
						<input type="password" name="regular-key" class="simple-rounded">
						<span class="input-caption text-small grey captions">（可选）</span>
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">备注私钥：</span>
						<input type="password" name="memo-key" class="simple-rounded">
						<span class="input-caption text-small grey captions">（可选）</span>
					</label>
				</p>
				<p class="red error"></p>
				<p><a class="button user-authentication">登录</a></p>
				<div class="addon captions"><p>当您登录账户时，密钥保存在您的浏览器中，不会传输到服务器。要从浏览器中移除密钥，请注销或清除浏览器缓存。</p></div>
			</div>
			<div class="session-manage">
				<div class="sessions"></div>
			</div>
			<div>
				<a class="nodes-config-action">选择节点（非必需）</a>
			</div>
			<div class="nodes-config hidden">
				<hr>
				<h3>选择节点</h3>
				<div class="nodes"></div>
			</div>
		</div>
		<div class="card portable-version-card small-borders text-right grey">
				有可用的独立版网站。 <a class="grey" data-href="/portable/">了解更多详情&hellip;</a>
		</div>
		`,
	select_lang:`<div class="select-lang captions">{items}</div>`,
	select_lang_item:`<a class="select-lang-action" data-lang="{lang}">{caption}</a>`,
	preset_view_portable:`
	<div class="card">
		<h3>独立版本</h3>
		<p>独立版 wallet.VIZ.world 允许您在不连接网站的情况下使用 VIZ 账户。即使子站点 <a href="https://wallet.viz.world">https://wallet.viz.world</a> 被屏蔽、被黑客攻击或因其他原因暂时或永久停止服务，您也不会察觉：本地版本与我们的服务器没有任何连接。</p>
		<p>要使用独立版本，请下载（例如到桌面以免丢失）单个文件 wallet-viz-world-portable.html，该文件包含您所需的一切，并在任何浏览器中打开它。它将像网站的 Web 版本一样工作。唯一的区别：由于技术原因，本地版本中没有“市场”部分，该部分仅在网站上可用。</p>
		<p>如果您的偏执程度爆表，我们建议将独立版本连接到您自己的 VIZ 区块链节点：您可以在起始页面执行此操作，无需输入用户名和密钥。</p>
		<p><a href="/portable.php" target="_blank" class="inline-button no-margin captions">下载 wallet-viz-world-portable.html</a></p>
	</div>
	<div class="card">

	</div>
	`,
	preset_view_portable_title:`独立版本`,

	preset_view_login:`
		<div class="card">
			<input type="hidden" name="back" value="">
			<p>
				<label class="input-descr">
					<span class="input-caption">账户：</span>
					<input type="text" name="login" class="simple-rounded">
				</label>
			</p>
			<p>
				<label class="input-descr">
					<span class="input-caption">主私钥：</span>
					<input type="password" name="master-key" class="simple-rounded">
					<span class="input-caption text-small grey captions">（可选 &mdash; 最高权限）</span>
				</label>
			</p>
			<p>
				<label class="input-descr">
					<span class="input-caption">活跃私钥：</span>
					<input type="password" name="active-key" class="simple-rounded">
					<span class="input-caption text-small grey captions">（必填 &mdash; 或此账户代理 &#129302; 的密钥）</span>
				</label>
			</p>
			<p>
				<label class="input-descr">
					<span class="input-caption">常规私钥：</span>
					<input type="password" name="regular-key" class="simple-rounded">
					<span class="input-caption text-small grey captions">（可选）</span>
				</label>
			</p>
			<p>
				<label class="input-descr">
					<span class="input-caption">备注私钥：</span>
					<input type="password" name="memo-key" class="simple-rounded">
					<span class="input-caption text-small grey captions">（可选）</span>
				</label>
			</p>
			<p class="red error"></p>
			<p><a class="button user-authentication">登录</a></p>
			<div class="addon captions">
				当连接账户时，密钥保存在您的浏览器中，不会发送到服务器。要从浏览器中移除密钥，请注销或清除浏览器缓存。
				<div class="authorized">
					<hr>
						您已登录以下账户：<span></span><br>
						要管理它们，<a data-href="/">请点击链接</a>。
				</div>
			</div>
		</div>`,

	preset_view_memo:`
		<div class="card">
			<input type="hidden" name="back" value="">
			<p>
				<label class="input-descr">
					<span class="input-caption">账户：</span>
					<input type="text" name="login" class="simple-rounded" disabled>
				</label>
			</p>
			<p>
				<label class="input-descr">
					<span class="input-caption">备注私钥：</span>
					<input type="password" name="memo-key" class="simple-rounded">
				</label>
				<br><span class="input-caption text-small grey captions">（<a class="memo-gen-new-key unselectable">生成新的</a>）</span>
			</p>
			<p class="red error"></p>
			<p class="green success"></p>
			<p>
				<a class="button save-memo-key-action">保存密钥</a>
				<span class="submit-button-ring"></span>
				<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
			</p>
			<div class="memo-new-key"></div>
			<div class="addon captions">
				密钥存储在您的浏览器中，不会发送到服务器。要从浏览器中移除密钥，请禁用账户或清除浏览器缓存。
			</div>
		</div>`,

	preset_view_signrequest_title:`登录请求`,
	preset_view_signrequest:`
		<div class="card">
			<h3>登录请求</h3>
			<p>第三方网站请求确认该账户属于您。仅签署普通（regular）密钥 &mdash; 不涉及主密钥和活跃密钥（资金、权限变更）。</p>
			<p><span class="input-caption">网站：</span> <b class="signreq-domain"></b></p>
			<p class="signreq-account-row" style="display:none">
				<label class="input-descr">
					<span class="input-caption">登录身份：</span>
					<select name="signreq-account" class="simple-rounded simple-rounded-size"></select>
				</label>
			</p>
			<p class="signreq-key-row" style="display:none">
				<label class="input-descr">
					<span class="input-caption">Regular私钥：</span>
					<input type="password" name="signreq-regular-key" class="simple-rounded">
				</label>
				<br><label class="check">在钱包中为此账户记住该密钥<input type="checkbox" name="signreq-remember-key"><span class="mark"></span></label>
			</p>
			<p class="red error"></p>
			<p class="green success"></p>
			<p class="signreq-confirm-row" style="display:none">
				<a class="button signreq-confirm-action">登录</a>
				<span class="submit-button-ring"></span>
				<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
			</p>
			<form class="signreq-post-form" method="POST" style="display:none">
				<input type="hidden" name="response" value="">
			</form>
			<div class="addon captions">链接本身无法为您登录 &mdash; 只有您点击按钮才能完成。签名有时效性且仅能使用一次（无法重复使用）。</div>
		</div>`,

	preset_view_settings:`
		<div class="page page-index">
			<div class="card transparent">
				<h3 class="adaptive-show-block">账户</h3>
				<div class="columns-view">
					<div class="column column-2 shadow grid">
						<h4 class="center captions">资料</h4>
						<!--<div class="icon icon-wide icon-150px icon-color-blue icon-config-account"></div>-->
						<div class="wide-buttons captions">
							<a class="wide-button" data-href="/settings/profile/">修改资料</a>
							<a class="wide-button" data-href="/settings/ns/">NS 记录 (VIZ DNS)</a>

						</div>
					</div>
					<div class="column column-2 shadow grid">
						<h4 class="center captions">访问权限</h4>
						<!--<div class="icon icon-wide icon-150px icon-color-blue icon-config-account"></div>-->
						<div class="wide-buttons captions">
							<a class="wide-button" data-href="/settings/reset-access/">重置密钥</a>
							<a class="wide-button" data-href="/settings/access/">管理访问权限</a>
							<a class="wide-button agents-link" data-href="/settings/agents/" style="display:none">代理</a>
								<a class="wide-button" data-href="/settings/security/">加密</a>
								<a class="wide-button" data-href="/settings/keys/">导出/导入密钥</a>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="page page-security" data-title="加密">
			<div class="card">
				<h3>钱包加密</h3>
				<p class="grey">可选择用口令把您的密钥和账户加密到加密容器中（任意字符，建议超过 6 位）。口令仅保存在内存中，并在加载时询问。请备份您的密钥——遗失的口令无法找回。</p>
				<div class="security-enable">
					<p class="green">加密已关闭（密钥以明文形式存储在此设备上）。</p>
					<p><label class="input-descr"><span class="input-caption">口令：</span><input type="password" name="enc-pass1" class="simple-rounded" autocomplete="new-password"></label></p>
					<p><label class="input-descr"><span class="input-caption">重复口令：</span><input type="password" name="enc-pass2" class="simple-rounded" autocomplete="new-password"></label></p>
					<p class="red enc-error"></p>
					<p class="green enc-success"></p>
					<p>
						<input class="enc-enable-action blue-button captions" type="button" value="启用加密">
						<span class="submit-button-ring"></span>
						<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
					</p>
				</div>
				<div class="security-manage">
					<p class="red">加密已开启（密钥存储在加密容器中）。</p>
				</div>
				<p class="green enc-note"></p>
			</div>
			<div class="card security-manage">
					<h3>更改口令</h3>
					<p><label class="input-descr"><span class="input-caption">当前口令：</span><input type="password" name="encc-cur" class="simple-rounded" autocomplete="off"></label></p>
					<p><label class="input-descr"><span class="input-caption">新口令：</span><input type="password" name="encc-new1" class="simple-rounded" autocomplete="new-password"></label></p>
					<p><label class="input-descr"><span class="input-caption">重复新口令：</span><input type="password" name="encc-new2" class="simple-rounded" autocomplete="new-password"></label></p>
					<p class="red encc-error"></p>
					<p class="green encc-success"></p>
					<p>
						<input class="enc-change-action blue-button captions" type="button" value="更改口令">
						<span class="submit-button-ring"></span>
						<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
					</p>
			</div>
			<div class="card security-manage passkey-box">
						<h3>指纹解锁（passkey）</h3>
						<p class="grey">通过设备 passkey（指纹 / Face ID，WebAuthn）额外解锁。口令仍是主密钥和后备方式 — 若生物识别不可用，可用口令解锁。仅在网站的 HTTPS 版本可用，离线文件中不可用。</p>
						<div class="passkey-enable">
							<p>
								<input class="pk-enable-action blue-button captions" type="button" value="启用指纹解锁">
								<span class="submit-button-ring"></span>
								<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
							</p>
						</div>
						<div class="passkey-manage">
							<p class="green">指纹解锁已启用。</p>
							<p><input class="pk-disable-action blue-button captions" type="button" value="禁用指纹解锁"></p>
						</div>
						<p class="red pk-error"></p>
						<p class="green pk-note"></p>
			</div>
			<div class="card security-manage">
					<h3>关闭加密</h3>
					<p><label class="input-descr"><span class="input-caption">口令：</span><input type="password" name="encd-cur" class="simple-rounded" autocomplete="off"></label></p>
					<p class="red encd-error"></p>
					<p class="green encd-success"></p>
					<p>
						<input class="enc-disable-action blue-button captions" type="button" value="关闭加密">
						<span class="submit-button-ring"></span>
						<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
					</p>
			</div>
			<p><hr><a data-href="/settings/">%%default_return_link%%</a></p>
		</div>
		<div class="page page-keys" data-title="导出/导入密钥">
			<div class="card">
				<h3>导出密钥</h3>
				<p class="grey">可读格式的备份 — 每行一个密钥，格式 account:type:key（类型：active、regular、memo）。任何持有这些密钥的人都能控制账户 — 请妥善保管备份。</p>
				<label class="check">所有已连接的账户（否则仅当前账户）<input type="checkbox" name="keys-export-all"><span class="mark"></span></label>
				<label class="check">下载为文件<input type="checkbox" name="keys-export-file"><span class="mark"></span></label>
				<p class="keys-enc-row"><label class="input-descr"><span class="input-caption">口令（已开启加密）：</span><input type="password" name="keys-export-pass" class="simple-rounded" autocomplete="off"></label></p>
				<p class="keys-bio-row"><input class="keys-export-bio-action blue-button captions" type="button" value="👆 用指纹确认"></p>
				<p>
					<input class="keys-export-action blue-button captions" type="button" value="导出">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
				</p>
				<p class="red keys-export-error"></p>
				<p class="green keys-export-success"></p>
				<p><label class="input-descr"><span class="input-caption">密钥 (account:type:key)：</span><textarea name="keys-export-out" class="simple-rounded wide" wrap="off" rows="8" autocomplete="off" spellcheck="false" readonly></textarea></label></p>
			</div>
			<div class="card">
				<h3>导入密钥</h3>
				<p class="grey">粘贴 account:type:key 行（每行一个）。无效行将被跳过。</p>
				<p><label class="input-descr"><span class="input-caption">密钥 (account:type:key)：</span><textarea name="keys-import-in" class="simple-rounded wide" wrap="off" rows="8" autocomplete="off" spellcheck="false"></textarea></label></p>
				<p><label class="radio">忽略重复项<input type="radio" name="keys-import-dup" value="ignore" checked><span class="mark"></span></label></p>
				<p><label class="radio">覆盖重复项<input type="radio" name="keys-import-dup" value="overwrite"><span class="mark"></span></label></p>
				<p class="keys-enc-row"><label class="input-descr"><span class="input-caption">口令（已开启加密）：</span><input type="password" name="keys-import-pass" class="simple-rounded" autocomplete="off"></label></p>
				<p class="keys-bio-row"><input class="keys-import-bio-action blue-button captions" type="button" value="👆 用指纹确认"></p>
				<p>
					<input class="keys-import-action blue-button captions" type="button" value="导入">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
				</p>
				<p class="red keys-import-error"></p>
				<p class="green keys-import-success"></p>
			</div>
			<div class="card">
				<h3>整个容器（JSON）</h3>
				<p class="grey">将所有账户备份为一个 JSON。若已启用加密，容器将按原样以加密形式导出（相同口令）— 可存放于任何位置。导入时会要求输入容器口令以解密。</p>
				<p>
					<input class="keys-cexport-action blue-button captions" type="button" value="导出容器（JSON）">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
				</p>
				<label class="check">下载为文件<input type="checkbox" name="keys-cexport-file"><span class="mark"></span></label>
				<p class="red keys-cexport-error"></p>
				<p class="green keys-cexport-success"></p>
				<p><label class="input-descr"><span class="input-caption">容器 (JSON)：</span><textarea name="keys-container-out" class="simple-rounded wide" wrap="off" rows="6" autocomplete="off" spellcheck="false" readonly></textarea></label></p>
				<h3>导入容器</h3>
				<p><label class="input-descr"><span class="input-caption">容器 (JSON)：</span><textarea name="keys-container-in" class="simple-rounded wide" wrap="off" rows="6" autocomplete="off" spellcheck="false"></textarea></label></p>
				<p><label class="input-descr"><span class="input-caption">容器口令：</span><input type="password" name="keys-container-pass" class="simple-rounded" autocomplete="off"></label></p>
				<p>
					<input class="keys-cimport-action blue-button captions" type="button" value="导入容器">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
				</p>
				<p class="red keys-cimport-error"></p>
				<p class="green keys-cimport-success"></p>
				<p><hr><a data-href="/settings/">%%default_return_link%%</a></p>
			</div>
		</div>
			<div class="page page-reset-access" data-title="重置密钥">
			<div class="card">
				<h3>重置密钥</h3>
				<p>注意！重置密钥时，所有旧的授权账户和附加密钥将从账户中删除。每种访问类型将只保留一个密钥。</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">要重置密钥的账户：</span>
						<input type="text" name="reset-access-login" class="simple-rounded">
					</label>
				</p>
				<p class="access-master-row">
					<label class="input-descr">
						<span class="input-caption">主密钥：</span>
						<input type="password" name="reset-access-master-key" class="simple-rounded" placeholder="5K...">
					</label>
				</p>
				<p class="green access-master-stored captions" style="display:none">主密钥已保存在此钱包中，将自动使用。</p>
				<p class="access-enc-row" style="display:none">
					<label class="input-descr">
						<span class="input-caption">加密码（口令）：</span>
						<input type="password" name="reset-access-enc-code" class="simple-rounded" autocomplete="off">
					</label>
				</p>

				<p class="red reset-access-error"></p>
				<p class="green reset-access-success"></p>
				<p>
					<input class="reset-access-action blue-button captions" type="button" value="重置密钥">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
				</p>

				<div class="account-keys hidden">
					<h3 class="left">密钥已替换！</h3>

					<p>账户：<span class="green account-login"></span></p>

					<p>密钥：</p>

					<p><span class="master-key captions">&hellip;</span> — 主密钥或所有者密钥</p>
					<p><span class="active-key captions">&hellip;</span> — 活跃密钥</p>
					<p><span class="regular-key captions">&hellip;</span> — 普通密钥</p>
					<p><span class="memo-key captions">&hellip;</span> — 备注密钥</p>

					<p>请立即保存您的密钥！</p>
				</div>

				<div class="addon captions"><h3>提示</h3><p>如果您想设置多重签名账户管理，请转到子章节 <a data-href="/settings/access/">管理访问权限</a>。</p></div>

				<p><hr><a data-href="/settings/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-profile" data-title="账户资料">
			<div class="card">
				<h3>账户资料</h3>
				<div class="public-profile"></div>
				<p>填写您的资料并将其保存到区块链（所有字段都不是必需的）。</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">姓名：</span>
						<input type="text" name="manage-profile-nickname" class="simple-rounded">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">关于自己：</span>
						<input type="text" name="manage-profile-about" maxlength="200" class="simple-rounded wide">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">头像（图片链接）：</span>
						<input type="text" name="manage-profile-avatar" placeholder="https://" class="simple-rounded wide">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">性别：</span>
						<select name="manage-profile-gender" class="simple-rounded simple-rounded-size">
							<option value="" selected>未指定</option>
							<option value="male" selected="">男性</option>
							<option value="female">女性</option>
							<option value="robot">机器人</option>
						</select>
					</label>
				</p>

				<p>
					<label class="input-descr">
						<span class="input-caption">城市，国家：</span>
						<input type="text" name="manage-profile-location" class="simple-rounded wide">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">兴趣（用逗号分隔）：</span>
						<input type="text" name="manage-profile-interests" class="simple-rounded wide">
					</label>
				</p>

				<p>
					<label class="input-descr">
						<span class="input-caption">网站：</span>
						<input type="text" name="manage-profile-site" class="simple-rounded">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">电子邮箱：</span>
						<input type="text" name="manage-profile-mail" class="simple-rounded">
					</label>
				</p>

				<p>
					<label class="input-descr">
						<span class="input-caption">Facebook：</span>
						<input type="text" name="manage-profile-facebook" class="simple-rounded" placeholder="账号">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">Instagram：</span>
						<input type="text" name="manage-profile-instagram" class="simple-rounded" placeholder="账号">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">Twitter：</span>
						<input type="text" name="manage-profile-twitter" class="simple-rounded" placeholder="账号">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">VK：</span>
						<input type="text" name="manage-profile-vk" class="simple-rounded" placeholder="账号">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">Telegram：</span>
						<input type="text" name="manage-profile-telegram" class="simple-rounded" placeholder="账号">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">Skype：</span>
						<input type="text" name="manage-profile-skype" class="simple-rounded" placeholder="账号">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">Viber：</span>
						<input type="text" name="manage-profile-viber" class="simple-rounded" placeholder="账号">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">WhatsApp：</span>
						<input type="text" name="manage-profile-whatsapp" class="simple-rounded" placeholder="账号">
					</label>
				</p>

				<p class="red manage-profile-error"></p>
				<p class="green manage-profile-success"></p>
				<p>
					<input class="manage-profile-action blue-button captions" type="button" value="保存">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
				</p>

				<div class="addon captions"><h3>提示</h3><p>所有发送的数据将被记录在区块链上且无法删除，但您可以随时编辑它。</p></div>

				<p><hr><a data-href="/settings/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-ns" data-title="NS 记录">
			<div class="card">
				<h3>NS 记录 (VIZ DNS)</h3>
				<p class="grey">将您账户名的 DNS 记录直接存储在区块链上：A 记录（IPv4，支持轮询）和 SSL 证书哈希（公钥的 SHA-256）。通过 account_metadata 操作写入账户元数据——您的资料字段会被保留。</p>
				<p><span class="input-caption">A 记录 (IPv4)：</span></p>
				<div class="ns-a-list"></div>
				<p><a class="inline-button ns-add-a captions">+ 添加 A 记录</a></p>
				<p>
					<label class="input-descr">
						<span class="input-caption">SSL 哈希 (SHA-256，可选)：</span>
						<input type="text" name="ns-ssl" placeholder="64 位十六进制" class="simple-rounded wide">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">TTL (秒)：</span>
						<input type="text" name="ns-ttl" placeholder="28800" class="simple-rounded simple-rounded-size">
					</label>
				</p>
				<p class="red ns-error"></p>
				<p class="green ns-success"></p>
				<p>
					<input class="ns-save-action blue-button captions" type="button" value="保存 NS 记录">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
				</p>
				<p><a class="inline-button grey ns-remove-action captions">删除所有 NS 记录</a></p>
				<p><hr><a data-href="/settings/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-agents" data-title="代理">
			<div class="card">
				<h3>代理（代理访问）</h3>
				<p class="grey">代理是一个独立的密钥，可以代表您的账户签署您勾选的操作。您自己的密钥不会被共享，您可以随时撤销代理。更换 active 或 master 密钥、恢复或出售账户时，所有代理都会被删除。</p>
				<p class="red agents-unsupported" style="display:none"></p>
				<div class="agents-form">
				<p>
					<label class="input-descr">
						<span class="input-caption">代理名称（a-z、0-9、_ 和 -）：</span>
						<input type="text" name="agents-name" class="simple-rounded">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">代理公钥：</span>
						<input type="text" name="agents-key" placeholder="VIZ..." class="simple-rounded wide">
					</label>
				</p>
				<p><a class="inline-button agents-gen-key captions">生成密钥</a></p>
				<p class="agents-new-key" style="display:none">
					%%agents_new_key%%<br>
					<button type="button" class="view-key agents-copy-key-action" aria-label="%%agents_copy_key%%" title="%%agents_copy_key%%"><code></code></button>
					<span role="status"></span>
				</p>
				<p><span class="input-caption">允许的操作：</span></p>
				<div class="agents-ops">
					<fieldset data-group="validator"><legend>验证者</legend><div></div></fieldset>
					<fieldset data-group="committee"><legend>委员会</legend><div></div></fieldset>
					<fieldset data-group="subscriptions"><legend>订阅</legend><div></div></fieldset>
					<fieldset data-group="account_market"><legend>账户及子账户市场</legend><div></div></fieldset>
					<fieldset data-group="escrow"><legend>托管</legend><div></div></fieldset>
					<fieldset data-group="pm"><legend>预测市场（PM）</legend><div></div></fieldset>
					<fieldset data-group="funds"><legend>转账、权益和奖励</legend><div></div></fieldset>
					<fieldset data-group="other"><legend>其他操作</legend><div></div></fieldset>
				</div>
				<p><span class="input-caption">有效期：</span></p>
				<p><label><input type="radio" name="agents-exp" value="0" checked> 永久</label></p>
				<p><label><input type="radio" name="agents-exp" value="1"> 截止日期（UTC）：</label> <input type="date" name="agents-exp-date" class="simple-rounded simple-rounded-size"></p>
				<p>
					<label class="input-descr">
						<span class="input-caption">Addons，用逗号分隔（例如 vizhub）：</span>
						<input type="text" name="agents-addons" placeholder="vizhub" class="simple-rounded wide">
					</label>
				</p>
				<p class="red agents-error"></p>
				<p class="green agents-success"></p>
				<p>
					<input class="agents-save-action blue-button captions" type="button" value="保存代理">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
				</p>
				</div>
				<hr>
				<h4>您的代理</h4>
				<div class="agents-list"></div>
				<p><hr><a data-href="/settings/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-access" data-title="账户访问权限">
			<div class="card">
				<h3>账户访问权限</h3>
				<p>注意！本小节面向高级用户。</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">账户：</span>
						<input type="text" name="manage-access-login" class="simple-rounded">
					</label>
				</p>
				<p class="red manage-access-preload-error"></p>
				<p class="green manage-access-preload-success"></p>
				<p>
					<input class="manage-access-preload-action blue-button captions" type="button" value="查看访问方案">
					<span class="submit-button-ring" rel="preload"></span>
					<span class="icon icon-margin hidden icon-color-blue icon-check" rel="preload"></span>
				</p>

				<div class="account-keys hidden">
					<hr>
					<h3 class="left">访问方案</h3>

					<p>账户：<span class="green account-login"></span></p>

					<p>主权限：</p>
					<div class="account-keys-master captions">
						<p>
							<label class="input-descr">
								<span class="input-caption">权重阈值：</span>
								<input type="text" name="master-weight-threshold" class="simple-rounded">
							</label>
						</p>
						<hr>
						<p class="bold">用于签名的密钥：</p>
						<div class="master-keys">
							<div class="none-auths">无密钥</div>
						</div>
						<div class="add-key-auths">
							<input class="simple-inline" type="text" name="public-key" placeholder="公钥">
							<input class="simple-inline" type="password" name="private-key" placeholder="私钥">
							<input class="simple-inline" type="text" name="weight" placeholder="权重">
							<a class="gen-key-auths-action blue-button-inline unselectable" rel="master">生成</a>
							<a class="add-key-auths-action blue-button-inline unselectable" rel="master">添加密钥</a>
						</div>
						<hr>
						<p class="bold">授权账户：</p>
						<div class="master-accounts">
							<div class="none-auths">无授权账户</div>
						</div>
						<div class="add-account-auths">
							<input class="simple-inline" type="text" name="account" placeholder="账户">
							<input class="simple-inline" type="text" name="weight" placeholder="权重">
							<a class="add-account-auths-action blue-button-inline unselectable" rel="master">添加账户</a>
						</div>
					</div>

					<p>活跃权限：</p>
					<div class="account-keys-active captions">
						<p>
							<label class="input-descr">
								<span class="input-caption">权重阈值：</span>
								<input type="text" name="active-weight-threshold" class="simple-rounded">
							</label>
						</p>
						<hr>
						<p class="bold">用于签名的密钥：</p>
						<div class="active-keys">
							<div class="none-auths">无密钥</div>
						</div>
						<div class="add-key-auths">
							<input class="simple-inline" type="text" name="public-key" placeholder="公钥">
							<input class="simple-inline" type="password" name="private-key" placeholder="私钥">
							<input class="simple-inline" type="text" name="weight" placeholder="权重">
							<a class="gen-key-auths-action blue-button-inline unselectable" rel="active">生成</a>
							<a class="add-key-auths-action blue-button-inline unselectable" rel="active">添加密钥</a>
						</div>
						<hr>
						<p class="bold">授权账户：</p>
						<div class="active-accounts">
							<div class="none-auths">无授权账户</div>
						</div>
						<div class="add-account-auths">
							<input class="simple-inline" type="text" name="account" placeholder="账户">
							<input class="simple-inline" type="text" name="weight" placeholder="权重">
							<a class="add-account-auths-action blue-button-inline unselectable" rel="active">添加账户</a>
						</div>
					</div>

					<p>普通权限：</p>
					<div class="account-keys-regular captions">
						<p>
							<label class="input-descr">
								<span class="input-caption">权重阈值：</span>
								<input type="text" name="regular-weight-threshold" class="simple-rounded">
							</label>
						</p>
						<hr>
						<p class="bold">用于签名的密钥：</p>
						<div class="regular-keys">
							<div class="none-auths">无密钥</div>
						</div>
						<div class="add-key-auths">
							<input class="simple-inline" type="text" name="public-key" placeholder="公钥">
							<input class="simple-inline" type="password" name="private-key" placeholder="私钥">
							<input class="simple-inline" type="text" name="weight" placeholder="权重">
							<a class="gen-key-auths-action blue-button-inline unselectable" rel="regular">生成</a>
							<a class="add-key-auths-action blue-button-inline unselectable" rel="regular">添加密钥</a>
						</div>
						<hr>
						<p class="bold">授权账户：</p>
						<div class="regular-accounts">
							<div class="none-auths">无授权账户</div>
						</div>
						<div class="add-account-auths">
							<input class="simple-inline" type="text" name="account" placeholder="账户">
							<input class="simple-inline" type="text" name="weight" placeholder="权重">
							<a class="add-account-auths-action blue-button-inline unselectable" rel="regular">添加账户</a>
						</div>
					</div>

					<p>
						<label class="input-descr">
							<span class="input-caption">备注密钥（<a class="manage-access-gen-memo unselectable">生成新的</a>）：</span>
							<input type="text" name="manage-access-memo-key" class="simple-rounded" placeholder="VIZ..." disabled>
						</label>
					</p>

					<p>
						<label class="input-descr">
							<span class="input-caption">当前 <span class="account-login bold"></span> 的主密钥：</span>
							<input type="password" name="manage-access-master-key" class="simple-rounded" placeholder="5K..." data-account="">
							<input type="hidden" name="manage-access-json-metadata">
						</label>
					</p>

					<p class="red manage-access-save-error"></p>
					<p>
						<input class="manage-access-save-action blue-button captions" type="button" value="保存访问方案">
						<span class="submit-button-ring" rel="save"></span>
						<span class="icon icon-margin hidden icon-color-blue icon-check" rel="save"></span>
					</p>
					<p class="green manage-access-save-success"></p>
					<div class="manage-access-new-keys"></div>
				</div>

				<div class="addon captions"><h3>提示</h3><p>如果您只是想重置账户的密钥 - 请转到子章节 <a data-href="/settings/reset-access/">重置密钥</a>。</p></div>

				<p><hr><a data-href="/settings/">%%default_return_link%%</a></p>
			</div>
		</div>`,

	preset_view_assets:`
		<div class="page page-index">
			<div class="card transparent">
				<h3 class="adaptive-show-block">资产</h3>
				<div class="columns-view">
					<div class="column column-3 shadow grid">
						<h4 class="center captions">能量</h4>
						<div class="energy-radial"><div class="energy-percentage captions"><span class="value" rel="energy">&hellip;</span><span class="symbol">%</span></div></div>
						<div class="wide-buttons captions">
							<a class="wide-button color-green" data-href="/assets/award/">奖励</a>
							<a class="wide-button color-green" data-href="/assets/fixed-award/">固定奖励</a>
						</div>
					</div>
					<div class="column column-3 shadow grid">
						<h4 class="center captions">资本</h4>
						<div class="shares-caption captions"><span class="value">&hellip;</span><span class="symbol"> viz</span></div>
						<div class="wide-buttons captions">
							<a class="wide-button color-green" data-href="/assets/stake-shares/">存入</a>
							<a class="wide-button color-green" data-href="/assets/unstake-shares/">提取</a>
							<a class="wide-button color-green" data-href="/assets/delegate-shares/">委托</a>
						</div>
					</div>
					<div class="column column-3 shadow grid">
						<h4 class="center captions">钱包</h4>
						<div class="tokens-caption standalone captions"><span class="value">&hellip;</span><span class="symbol"> viz</span></div>
						<div class="wide-buttons captions">
							<a class="wide-button color-green" data-href="/assets/transfer/">转账</a>
							<a class="wide-button color-green" data-href="/assets/checks/">支票</a>
						</div>
					</div>
				</div>
				<div class="columns-view">
					<div class="column column-1 shadow grid">
						<h4 class="center captions">预测市场</h4>
						<div class="wide-buttons captions">
							<a class="wide-button color-green" data-href="/pm/">市场</a>
							<a class="wide-button color-green" data-href="/pm/completed/">我的已完成</a>
						<a class="wide-button color-green" data-href="/pm/pool/">流动性资金池</a>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="page page-stake-shares" data-title="存入社会资本">
			<div class="card">
				<h3>存入社会资本</h3>
				<div class="account-balance captions">
					<div>余额：<span rel="token" class="fill-stake-shares-amount-action">&hellip;</span> viz</div>
					<div>资本：<span rel="shares">&hellip;</span> viz</div>
				</div>
				<p>
					<label class="input-descr">
						<span class="input-caption">将多少 viz 存入资本：</span>
						<input type="text" name="stake-shares-tokens-amount" class="simple-rounded" placeholder="0.00 viz">
					</label>
				</p>
				<p class="red stake-shares-error"></p>
				<p class="green stake-shares-success"></p>
				<p>
					<input class="stake-shares-action green-button captions" type="button" value="确认">
					<span class="submit-button-ring" rel="stake"></span>
					<span class="icon icon-margin hidden icon-color-green icon-check" rel="stake"></span>
				</p>

				<div class="addon captions"><h3>提示</h3><p>您可以通过从余额中存入 viz 代币来增加您的社会资本。反向操作最多需要 <span class="median-props" rel="withdraw_intervals">&hellip;</span> 天。</p></div>

				<p><hr><a data-href="/assets/">%%default_return_link%%</a></p>

				<div class="table-view captions">
					<div class="table-header">
						<h3>存入社会资本的历史记录 <span class="loading">%%default_loading%%</span></h3>
					</div>
					<div class="table-data history" data-operations="transfer_to_vesting" data-lower-bound="" data-upper-bound="">
					</div>
					<div class="table-footer">
						<a class="inline-button history-load-more-action">%%default_loading_more%%</a>
					</div>
				</div>
			</div>
		</div>
		<div class="page page-unstake-shares" data-title="提取社会资本">
			<div class="card">
				<h3>提取社会资本</h3>
				<div class="shares-balance table-view captions">
					<div class="table-header">
						<h3>社会资本</h3>
					</div>
					<div class="table-data">
						<div class="columns-view adaptive-hide-flex">
							<div class="column-view column-3">自有</div>
							<div class="column-view column-3">已委托</div>
							<div class="column-view column-flex">有效</div>
						</div>
						<div class="columns-view">
							<div class="column-view column-3 vesting-shares">&hellip;</div>
							<div class="column-view column-3 delegated-vesting-shares received-vesting-shares">&hellip;</div>
							<div class="column-view column-flex effective-vesting-shares">&hellip;</div>
						</div>
					</div>
					<div class="table-footer">

					</div>
				</div>
				<div class="addon account-withdraw-status hidden captions">
					<p>您已经有一个正在进行的提取社会资本流程，参数如下：</p>
					<p>待提取代币总额 — <span rel="to_withdraw"></span></p>
					<p>已提取 — <span rel="withdrawn"></span></p>
					<p>等待提取 — <span rel="left_to_withdraw"></span></p>
					<p>每日提取代币数量 — <span rel="vesting_withdraw_rate"></span></p>
					<p>下次提取 — <span rel="next_vesting_withdrawal"></span></p>
					<p>距离完全提取还剩天数 — <span rel="left_to_withdraw_duration"></span></p>
					<p class="red stop-unstake-shares-error"></p>
					<p><input class="stop-unstake-shares-action green-button captions" type="button" value="停止"><span class="submit-button-ring" rel="stop"></span></p>
				</div>
				<p>
					<label class="input-descr">
						<span class="input-caption">从资本中提取多少 viz：</span>
						<input type="text" name="unstake-shares-tokens-amount" class="simple-rounded" placeholder="0.00 viz">
						<span class="range-slider">
							<input class="range-slider-input range-slider-color-green simple-rounded-size" data-result-element="input[name=unstake-shares-tokens-amount]" data-input-element=".page-unstake-shares .shares-balance .vesting-shares" type="range" value="0" min="0" max="100" step="5">
							<span class="range-slider-value captions" rel="percent">0%</span>
						</span>
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">在资本中保留多少 viz：</span>
						<input type="text" name="unstake-shares-tokens-left" class="simple-rounded" placeholder="0.00 viz">
						<span class="range-slider">
							<input class="range-slider-input range-slider-color-green simple-rounded-size" data-result-element="input[name=unstake-shares-tokens-left]" data-input-element=".page-unstake-shares .shares-balance .vesting-shares" type="range" value="0" min="0" max="100" step="5">
							<span class="range-slider-value captions" rel="percent">0%</span>
						</span>
					</label>
				</p>
				<p>每日提取 viz 数量：<span class="unstake-shares-partition">&hellip;</span></p>
				<p>预计时间：<span class="unstake-shares-duration">&hellip;</span></p>
				<p class="red unstake-shares-error"></p>
				<p class="green unstake-shares-success"></p>
				<p>
					<input class="unstake-shares-action green-button captions" type="button" value="确认">
					<span class="submit-button-ring" rel="unstake"></span>
					<span class="icon icon-margin hidden icon-color-green icon-check" rel="unstake"></span>
				</p>

				<div class="addon captions"><h3>提示</h3><p>社会资本的提取是按每日 1/<span class="median-props" rel="withdraw_intervals">&hellip;</span> 的比例，从激活提取之日起分批进行。</p></div>

				<p><hr><a data-href="/assets/">%%default_return_link%%</a></p>

				<div class="table-view captions">
					<div class="table-header">
						<h3>提取社会资本的历史记录 <span class="loading">%%default_loading%%</span></h3>
					</div>
					<div class="table-data history" data-operations="fill_vesting_withdraw,withdraw_vesting" data-lower-bound="" data-upper-bound="">
					</div>
					<div class="table-footer">
						<a class="inline-button history-load-more-action">%%default_loading_more%%</a>
					</div>
				</div>
			</div>
		</div>
		<div class="page page-delegate-shares" data-title="委托社会资本">
			<div class="card">
				<h3>委托社会资本</h3>
				<div class="shares-balance table-view captions">
					<div class="table-header">
						<h3>社会资本</h3>
					</div>
					<div class="table-data">
						<div class="columns-view adaptive-hide-flex">
							<div class="column-view column-3">自有</div>
							<div class="column-view column-3">已委托</div>
							<div class="column-view column-flex">有效</div>
						</div>
						<div class="columns-view">
							<div class="column-view column-3 vesting-shares">&hellip;</div>
							<div class="column-view column-3 delegated-vesting-shares received-vesting-shares">&hellip;</div>
							<div class="column-view column-flex effective-vesting-shares">&hellip;</div>
						</div>
					</div>
					<div class="table-footer">

					</div>
				</div>
				<p>
					<label class="input-descr">
						<span class="input-caption">接收者：</span>
						<input type="text" name="delegate-shares-account" class="simple-rounded" placeholder="">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">委托数量：</span>
						<input type="text" name="delegate-shares-tokens-amount" class="simple-rounded" placeholder="0.00 viz">
						<span class="input-caption text-small grey captions delegate-shares-max-tokens-amount-action">（最大 <span class="delegate-shares-max-tokens-amount">&hellip;</span>）</span>
					</label>
				</p>
				<p class="red delegate-shares-error"></p>
				<p class="green delegate-shares-success"></p>
				<p>
					<input class="delegate-shares-action green-button captions" type="button" value="确认">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-green icon-check"></span>
				</p>

				<div class="addon captions"><h3>提示</h3><p>如果您决定向同一账户委托不同数量的资本，您必须指定这个新数量。</p></div>

				<p><hr><a data-href="/assets/">%%default_return_link%%</a></p>
			</div>
			<div class="card">
				<h3>流出委托</h3>
				<div class="table-view outcome-delegations captions">
					<div class="table-header">
						<div class="columns-view adaptive-hide-flex">
							<div class="column-view column-3">账户</div>
							<div class="column-view column-3">资本</div>
							<div class="column-view column-flex">操作</div>
						</div>
						<div class="columns-view adaptive-show-flex">
							<div class="column-view column-flex"></div>
						</div>
					</div>
					<div class="table-data">
					</div>
					<div class="table-footer">最多显示 1,000 条记录</div>
				</div>
			</div>
			<div class="card">
				<h3>流入委托</h3>
				<div class="table-view income-delegations captions">
					<div class="table-header">
						<div class="columns-view adaptive-hide-flex">
							<div class="column-view column-3">账户</div>
							<div class="column-view column-flex">资本</div>
						</div>
						<div class="columns-view adaptive-show-flex">
							<div class="column-view column-flex"></div>
						</div>
					</div>
					<div class="table-data">
					</div>
					<div class="table-footer">最多显示 1,000 条记录</div>
				</div>
			</div>
		</div>
		<div class="page page-transfer" data-title="转账">
			<div class="card">
				<h3>转账</h3>
				<div class="account-balance captions">
					<div>余额：<span rel="token" class="fill-transfer-amount-action">&hellip;</span> viz</div>
				</div>
				<p class="transfer-templates-wrapper">
					<label class="input-descr">
						<span class="input-caption">模板：</span>
						<select name="transfer-template" class="simple-rounded simple-rounded-size">
							<option value="0" selected>不使用</option>
							<option value="4" data-account="gph.xchng" data-tokens-amount-fee="10" data-memo="log:" data-memo-format="log:GRAPHENE-LOGIN" data-memo-check="^log:([a-z0-9\-\.]+)$" data-memo-encrypt="false">Graphene 上的 XCHNG</option>
							<option value="1" data-account="xchng" data-tokens-amount-fee="10" data-memo="log:" data-memo-format="log:BITSHARES-LOGIN" data-memo-check="^log:([a-z0-9\-\.]+)$" data-memo-encrypt="false">BitShares 上的 XCHNG</option>
							<option value="2" data-account="gls.xchng" data-tokens-amount-fee="0" data-memo="log:" data-memo-format="log:GOLOS-LOGIN" data-memo-check="^log:([a-z0-9\-\.]+)$" data-memo-encrypt="false">GOLOS 上的 XCHNG</option>
							<option value="3" data-account="vmp" data-tokens-amount-fee="0" data-memo="Mx" data-memo-format="Minter address" data-memo-check="^Mx([a-f0-9\-\.]+)$" data-memo-encrypt="false">Minter 上的 VIZCHAIN</option>
							<option value="5" data-account="gram.gate" data-tokens-amount-fee="0" data-memo="" data-memo-format="TON 钱包地址 (EQ…/UQ…)" data-memo-ton="1" data-memo-encrypt="false">wVIZ → GRAM (TON)</option>

						</select>
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">接收者：</span>
						<input type="text" name="transfer-account" class="simple-rounded" placeholder="">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">金额：</span>
						<input type="text" name="transfer-tokens-amount" class="simple-rounded" placeholder="0.00 viz">
						<span class="input-caption text-small grey captions transfer-tokens-amount-caption" style="display:none">（手续费：<span class="transfer-tokens-amount-fee">&hellip;</span>）</span>
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">附言：</span>
						<input type="text" name="transfer-memo" class="simple-rounded" placeholder="">
						<span class="input-caption text-small grey captions transfer-memo-caption" style="display:none">（格式：<span class="transfer-memo-format">&hellip;</span>）</span>
					</label>
				</p>
				<p class="encode-memo-checkbox">
					<label class="check color-red">加密附言<input type="checkbox" name="encode-memo"><span class="mark"></span></label>
				</p>
				<p class="memo-key-optional">
					<label class="input-descr">
						<span class="input-caption">备注密钥：</span>
						<input type="password" name="memo-key" class="simple-rounded" placeholder="5K...">
					</label>
				</p>
				<p class="red transfer-error"></p>
				<p class="green transfer-success"></p>
				<p>
					<input class="transfer-action green-button captions" type="button" value="确认">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-green icon-check"></span>
				</p>

				<div class="addon captions"><h3>提示</h3>
					<p class="transfer-templates-hint">使用模板进行标准转账，以避免可能导致资金损失的错误。</p>
					<p>加密时，您的备注密钥将保存在您的浏览器中，直到您关闭账户。如果账户没有备注密钥，请在 <a data-href="/settings/access/">管理访问权限</a> 部分生成一个。</p>
				</div>

				<p><hr><a data-href="/assets/">%%default_return_link%%</a></p>

				<div class="table-view captions">
					<div class="table-header">
						<h3>转账历史 <span class="loading">%%default_loading%%</span></h3>
					</div>
					<div class="table-data history" data-operations="transfer" data-lower-bound="" data-upper-bound="">
					</div>
					<div class="table-footer">
						<a class="inline-button history-load-more-action">%%default_loading_more%%</a>
					</div>
				</div>
			</div>
		</div>
		<div class="page page-checks" data-title="支票">
			<div class="card">
				<h3>支票</h3>
				<div class="account-balance captions">
					<div>余额：<span rel="token">&hellip;</span> viz</div>
				</div>
				<h3>新支票</h3>
				<p>
					<label class="input-descr">
						<span class="input-caption">金额：</span>
						<input type="text" name="invites-create-amount" class="simple-rounded" placeholder="0.00 viz">
						<span class="input-caption text-small grey captions">（最低：<span class="create-invite-min-balance">&hellip;</span>）</span>
					</label>
				</p>
				<p class="red invites-create-error"></p>
				<p class="green invites-create-success"></p>
				<p>
					<input class="invites-create-action green-button captions" type="button" value="创建支票">
					<span class="submit-button-ring" rel="create"></span>
					<span class="icon icon-margin hidden icon-color-green icon-check" rel="create"></span>
				</p>
				<div class="invites-create hidden"></div>
				<div class="addon captions"><h3>提示</h3><p>创建支票后，您将收到一个兑换码。请务必保存它，因为如果丢失，将无法兑换。</p></div>
				<hr>
				<h3>兑换支票</h3>
				<p>
					<label class="input-descr">
						<span class="input-caption">接收者：</span>
						<input type="text" name="invites-claim-receiver" class="simple-rounded">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">兑换码：</span>
						<input type="text" name="invites-claim-code" class="simple-rounded" placeholder="5K...">
						<span class="input-caption text-small grey captions invites-claim-code-caption" style="display:none">（包含：<span class="invites-claim-code-balance">&hellip;</span>）</span>
					</label>
				</p>
				<p><label class="radio">到余额<input type="radio" name="invites-claim-capital" value="false" checked><span class="mark"></span></label></p>
				<p><label class="radio">到资本<input type="radio" name="invites-claim-capital" value="true"><span class="mark"></span></label></p>
				<p class="red invites-claim-error"></p>
				<p class="green invites-claim-success"></p>
				<p>
					<input class="invites-new-claim-action green-button captions" type="button" value="确认">
					<!--
						<input class="invites-claim-action green-button captions" type="button" value="将支票兑换到余额">
						<input class="invites-use-action green-button captions" type="button" value="将支票兑换到资本">
					-->
					<span class="submit-button-ring" rel="claim"></span>
					<span class="icon icon-margin hidden icon-color-green icon-check" rel="claim"></span>
				</p>
				<div class="addon captions"><h3>提示</h3><p>关于在您自己或另一个账户上兑换支票的信息会保存在区块链上并公开可用。</p></div>
				<p><hr><a data-href="/assets/">%%default_return_link%%</a></p>

				<div class="table-view captions">
					<div class="table-header">
						<h3>支票簿 <span class="loading">%%default_loading%%</span></h3>
					</div>
					<div class="table-data history" data-operations="create_invite,claim_invite_balance,use_invite_balance" data-lower-bound="" data-upper-bound="">
					</div>
					<div class="table-footer">
						<a class="inline-button history-load-more-action">%%default_loading_more%%</a>
					</div>
				</div>
			</div>
		</div>

		<div class="page page-award" data-title="奖励">
			<div class="card">
				<h3>奖励</h3>
				<div class="account-balance captions">
					<div>能量：<span rel="energy">&hellip;</span>%</div>
					<div>资本：<span rel="effective_shares">&hellip;</span> viz</div>
				</div>
				<p>
					<label class="input-descr">
						<span class="input-caption">接收者：</span>
						<input type="text" name="award-account" class="simple-rounded">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">消耗能量：</span>
						<input type="text" name="award-energy" class="simple-rounded" placeholder="0.00%">
					</label>
					<span class="range-slider">
						<input class="range-slider-input range-slider-color-green simple-rounded-size" data-result-element="input[name=award-energy]" data-input-element=".page-award .account-balance span[rel=effective_shares]" type="range" value="0" min="0" max="10000" step="1">
						<span class="range-slider-value captions" rel="amount">~0.00 viz</span>
					</span>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">附言：</span>
						<input type="text" name="award-memo" class="simple-rounded" placeholder="">
					</label>
				</p>
				<p>
					<label class="check color-red">加密附言<input type="checkbox" name="encode-memo"><span class="mark"></span></label>
				</p>
				<p class="memo-key-optional">
					<label class="input-descr">
						<span class="input-caption">备注密钥：</span>
						<input type="password" name="memo-key" class="simple-rounded" placeholder="5K...">
					</label>
				</p>
				<p class="red award-error"></p>
				<p class="green award-success"></p>
				<p>
					<input class="award-action green-button captions" type="button" value="奖励">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-green icon-check"></span>
				</p>
				<div class="addon captions">
					<h3>提示</h3>
					<p>此页面显示有效社会资本，其中包括委托。</p>
					<p>实际奖励金额可能与显示的略有不同。</p>
					<p>加密时，备注密钥将保存在浏览器中，直到您禁用账户。如果账户没有备注密钥，请在 <a data-href="/settings/">设置</a> - <a data-href="/settings/access/">管理访问权限</a> 中生成一个。</p>
				</div>

				<p><hr><a data-href="/assets/">%%default_return_link%%</a></p>

				<div class="table-view captions">
					<div class="table-header">
						<h3>奖励历史 <span class="loading">%%default_loading%%</span></h3>
					</div>
					<div class="table-data history" data-operations="award,receive_award" data-lower-bound="" data-upper-bound="">
					</div>
					<div class="table-footer">
						<a class="inline-button history-load-more-action">%%default_loading_more%%</a>
					</div>
				</div>
			</div>
		</div>

		<div class="page page-fixed-award" data-title="固定奖励">
			<div class="card">
				<h3>固定奖励</h3>
				<div class="account-balance captions">
					<div>能量：<span rel="energy">&hellip;</span>%</div>
					<div>资本：<span rel="effective_shares">&hellip;</span> viz</div>
				</div>
				<p>
					<label class="input-descr">
						<span class="input-caption">接收者：</span>
						<input type="text" name="fixed-award-account" class="simple-rounded">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">奖励金额：</span>
						<input type="text" name="fixed-award-amount" class="simple-rounded" placeholder="0.000 VIZ">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">最大能量：</span>
						<input type="text" name="fixed-award-max-energy" class="simple-rounded" placeholder="100.00%">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">附言：</span>
						<input type="text" name="fixed-award-memo" class="simple-rounded" placeholder="">
					</label>
				</p>
				<p>
					<label class="check color-red">加密附言<input type="checkbox" name="encode-memo"><span class="mark"></span></label>
				</p>
				<p class="memo-key-optional">
					<label class="input-descr">
						<span class="input-caption">备注密钥：</span>
						<input type="password" name="memo-key" class="simple-rounded" placeholder="5K...">
					</label>
				</p>
				<p class="red fixed-award-error"></p>
				<p class="green fixed-award-success"></p>
				<p>
					<input class="fixed-award-action green-button captions" type="button" value="固定奖励">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-green icon-check"></span>
				</p>
				<div class="addon captions">
					<h3>提示</h3>
					<p>固定奖励从您的社会资本中向接收者支付确定金额的 VIZ。</p>
					<p>最大能量限制您愿意花费多少能量来支付此奖励。</p>
				</div>

				<p><hr><a data-href="/assets/">%%default_return_link%%</a></p>

				<div class="table-view captions">
					<div class="table-header">
						<h3>固定奖励历史 <span class="loading">%%default_loading%%</span></h3>
					</div>
					<div class="table-data history" data-operations="fixed_award" data-lower-bound="" data-upper-bound="">
					</div>
					<div class="table-footer">
						<a class="inline-button history-load-more-action">%%default_loading_more%%</a>
					</div>
				</div>
			</div>
		</div>`,

	preset_view_dao:`
		<div class="page page-index">
			<div class="card transparent">
				<h3 class="adaptive-show-block">DAO</h3>
				<div class="columns-view">
					<div class="column column-2 shadow grid">
						<h4 class="center captions">验证人</h4>
						<!--<div class="icon icon-wide icon-150px icon-color-orange icon-validators"></div>-->
						<div class="wide-buttons captions">
							<a class="wide-button color-orange" data-href="/dao/validators/">投票</a>
							<a class="wide-button color-orange" data-href="/dao/validator-params/">设置参数</a>
							<a class="wide-button color-orange" data-href="/dao/validator-reward-sharing/">奖励分享</a>
						</div>
					</div>
					<div class="column column-2 shadow">
						<h4 class="center captions">基金</h4>
						<!--<div class="icon icon-wide icon-150px icon-color-orange icon-fund"></div>-->
						<div class="wide-buttons captions">
							<a class="wide-button color-orange" data-href="/dao/fund-create-request/">提交请求</a>
							<a class="wide-button color-orange" data-href="/dao/fund-requests/">审查请求</a>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="page page-validators" data-title="验证人">
			<div class="card">
				<h3>验证人</h3>
				<div class="account-balance captions">
					<div>资本：<span rel="shares">&hellip;</span> viz</div>
				</div>
				<p>在您选择的验证人旁边打勾。您的投票将立即被计入。</p>
				<div class="addon captions">
					<h3>提示</h3>
					<p>对验证人的投票仅计算您自己的社会资本，不考虑委托。<br>
					投票权重等于社会资本除以当选验证人的数量。</p>
				</div>

				<p>
					<label class="input-descr">
						<span class="input-caption">将投票权代理给账户：</span>
						<input type="text" name="validator-proxy" class="simple-rounded" placeholder="">
					</label>
				</p>
				<p class="red validator-proxy-error"></p>
				<p class="green validator-proxy-success"></p>
				<p>
					<input class="validator-proxy-action orange-button captions" type="button" value="确认">
					<span class="submit-button-ring" rel="proxy"></span>
					<span class="icon icon-margin hidden icon-color-orange icon-check" rel="proxy"></span>
				</p>
				<hr>

				<div class="validators-list"><p class="loading"><span class="submit-button-ring" style="display:inline-block"></span> %%default_loading%%</p></div>
				<div class="inactive-validators-list"></div>

				<p><hr><a data-href="/dao/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-validator-params" data-title="设置参数">
			<div class="card">
				<h3>设置参数</h3>
				<p>声明自己为验证人和/或设置区块链的投票参数。</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">验证人声明链接：</span>
						<input type="text" name="validator-setup-url" class="simple-rounded" placeholder="https://">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">签名密钥（公钥）：</span>
						<input type="text" name="validator-setup-signing-key" class="simple-rounded" placeholder="VIZ...">
						<span class="input-caption text-small grey captions validator-setup-use-prev-key-wrap" style="display:none">（<a class="validator-setup-use-prev-key unselectable">使用上一个</a>）</span>
						<span class="input-caption text-small grey captions validator-setup-signing-key-action">（生成：<span class="validator-setup-signing-private-key">&mdash;</span>）</span>
					</label>
				</p>
				<label class="check color-red fee-checkbox">当账户被声明为验证人时，将被收取 <span class="median-props" rel="validator_declaration_fee">&hellip; viz</span> 的费用。<input type="checkbox" name="validator-declaration-fee"><span class="mark"></span></label>
				<p class="red validator-setup-error"></p>
				<p class="green validator-setup-success"></p>
				<p>
					<input class="validator-setup-action orange-button captions" type="button" value="确认">
					<span class="submit-button-ring" rel="setup"></span>
					<span class="icon icon-margin hidden icon-color-orange icon-check" rel="setup"></span>
				</p>
				<div class="addon captions">
					<h3>提示</h3>
					<p>您可以将签名密钥设置为空白以暂时或永久禁用验证人。</p>
				</div>
				<div class="validator-set-props"></div>

				<p><hr><a data-href="/dao/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-validator-reward-sharing" data-title="奖励分享">
			<div class="card">
				<h3>奖励分享</h3>
				<p>设置您的区块奖励中将在每个周期结束时分配给投票支持您的权益持有人（选民）的百分比。</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">分享率（0.00% &mdash; 100.00%）：</span>
						<input type="text" name="validator-reward-sharing-rate" class="simple-rounded" placeholder="0.00%">
					</label>
				</p>
				<p class="red validator-reward-sharing-error"></p>
				<p class="green validator-reward-sharing-success"></p>
				<p>
					<input class="validator-reward-sharing-action orange-button captions" type="button" value="确认">
					<span class="submit-button-ring" rel="reward-sharing"></span>
					<span class="icon icon-margin hidden icon-color-orange icon-check" rel="reward-sharing"></span>
				</p>
				<div class="addon captions">
					<h3>提示</h3>
					<p>输入 0%（不分享）到 100%（完全分享）之��的值。奖励以 TOKEN 累积，并在每个由 <em>distribution_epoch_length</em> 定义的周期结束时分配给权益持有人。权益持有人按其投票权重和投票时间比例获得 SHARES。</p>
				</div>

				<p><hr><a data-href="/dao/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-fund-create-request" data-title="向基金提交请求">
			<div class="card">
				<h3>向基金提交请求</h3>
				<p>
					<label class="input-descr">
						<span class="input-caption">请求的简短描述（不超过 200 个字符）：</span>
						<input type="text" name="fund-create-request-descr" class="simple-rounded wide" placeholder="" maxlength="200">
					</label>
				</p>

				<p>
					<label class="input-descr">
						<span class="input-caption">请求描述链接：</span>
						<input type="text" name="fund-create-request-url" class="simple-rounded wide" placeholder="https://">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">资金接收账户：</span>
						<input type="text" name="fund-create-request-worker" class="simple-rounded" placeholder="">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">最低金额：</span>
						<input type="text" name="fund-create-request-min-amount" class="simple-rounded" placeholder="0.00 viz">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">最高金额（不超过 500,000.00 viz）：</span>
						<input type="text" name="fund-create-request-max-amount" class="simple-rounded" placeholder="0.00 viz">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">请求审查持续时间（天）（5 到 30 天）：</span>
						<input type="text" name="fund-create-request-duration" class="simple-rounded" placeholder="0">
					</label>
				</p>
				<label class="check color-red fee-checkbox">创建请求时，您的钱包将被收取 <span class="median-props" rel="committee_create_request_fee">&hellip; viz</span> 的费用。<input type="checkbox" name="committee-create-request-fee"><span class="mark"></span></label>
				<p class="red fund-create-request-error"></p>
				<p class="green fund-create-request-success"></p>
				<p>
					<input class="fund-create-request-action orange-button captions" type="button" value="确认">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-orange icon-check"></span>
				</p>
				<div class="addon captions">
					<h3>提示</h3>
					<p>您每天最多只能提交 1 个请求。</p>
				</div>

				<p><hr><a data-href="/dao/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-fund-requests" data-title="向基金提交的新请求">
			<div class="card">
				<div class="section-fund-request section">
				</div>
				<div class="section-fund-requests section">
					<h3>向基金提交的新请求</h3>
					<div class="account-balance captions">
						<div>基金余额：<span class="fund-balance">&hellip;</span></div>
					</div>
					<div class="fund-requests fund-active-requests" data-status="0"></div>
					<p><hr><a class="inline-button color-orange no-margin fund-show-others-requests captions">%%fund_show_other_requests%%</a></p>
					<div class="fund-others">
						<div class="fund-requests fund-approved-requests" data-status="4"><h3>已批准的请求</h3></div>
						<div class="fund-requests fund-paid-requests" data-status="5"><h3>已全额支付的请求</h3></div>
						<div class="fund-requests fund-refused-by-votes-requests" data-status="2"><h3>票数不足</h3></div>
						<div class="fund-requests fund-refused-by-amount-requests" data-status="3"><h3>未达到请求的最低金额</h3></div>
						<div class="fund-requests fund-canceled-requests" data-status="1"><h3>创建者取消</h3></div>
					</div>

					<p><hr><a data-href="/dao/">%%default_return_link%%</a></p>
				</div>
			</div>
		</div>`,
	preset_view_account:`
		<div class="page page-index">
			<div class="card transparent">
				<h3 class="adaptive-show-block">账户</h3>
				<div class="columns-view">
					<div class="column column-3 shadow grid">
						<h4 class="center captions">创建</h4>
						<!--<div class="icon icon-wide icon-150px icon-color-blue icon-add-account"></div>-->
						<div class="wide-buttons captions">
							<a class="wide-button" data-href="/account/create-account/">账户</a>
							<a class="wide-button" data-href="/account/create-subaccount/">子账户</a>
						</div>
					</div>
					<div class="column column-3 shadow grid buy-account-column">
						<h4 class="center captions">购买</h4>
						<!--<div class="icon icon-wide icon-100px icon-color-red icon-buy-account"></div>-->
						<div class="wide-buttons captions">
							<a class="wide-button" data-href="/account/buy-short-account/">双字符</a>
							<a class="wide-button" data-href="/account/buy-account/">账户</a>
							<a class="wide-button" data-href="/account/buy-subaccount/">子账户</a>
						</div>
					</div>
					<div class="column column-3 shadow grid sell-account-column">
						<h4 class="center captions">出售</h4>
						<!--<div class="icon icon-wide icon-100px icon-color-red icon-buy-subaccount"></div>-->
						<div class="wide-buttons captions">
							<a class="wide-button" data-href="/account/sell-account/">账户</a>
							<a class="wide-button" data-href="/account/sell-subaccount/">子账户</a>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="page page-create-account" data-title="创建账户">
			<div class="card">
				<h3>创建账户</h3>
				<div class="account-balance captions">
					<div>余额：<span rel="token">&hellip;</span> viz</div>
					<div>可用资本：<span rel="available_shares">&hellip;</span> viz</div>
				</div>
				<p>
					<label class="input-descr">
						<span class="input-caption">新账户名：</span>
						<input type="text" name="create-account-login" class="simple-rounded">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">从余额中转出：</span>
						<input type="text" name="create-account-token-amount" class="simple-rounded" placeholder="1.00 viz" value="1.00 viz">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">委托资本：</span>
						<input type="text" name="create-account-shares-amount" class="simple-rounded" placeholder="10.00 viz">
					</label>
				</p>
				<p class="red create-account-available"></p>
				<p class="red create-account-error"></p>
				<p>
					<label class="check">创建后立即将此账户连接到钱包<input type="checkbox" name="create-account-connect" checked="checked"><span class="mark"></span></label>
				</p>
				<p class="green create-account-connected hidden">账户已连接到此钱包。</p>
				<p>
					<input class="create-account-action blue-button captions" type="button" value="创建">
					<span class="submit-button-ring" rel="create-account"></span>
					<span class="icon icon-margin hidden icon-color-blue icon-check" rel="create-account"></span>
				</p>
				<div class="addon captions">
					<h3>提示</h3>
					<p>要创建账户，您需要至少给予他 <span class="median-props" rel="account_creation_fee">1.00 viz</span> 或委托至少 <span class="median-props" rel="create_account_delegation_fee">10.00 viz</span> 的资本。</p>
					<p>关于转账或委托资本的信息将在区块链上可用。要使用邀请匿名创建账户，请使用下面的表单。</p>
				</div>
				<div class="account-keys hidden">
					<h3 class="left">恭喜！</h3>

					<p>创建的账户：<span class="green account-login"></span></p>

					<p>密钥：</p>

					<p><span class="master-key captions">&hellip;</span> — 主密钥或所有者密钥</p>
					<p><span class="active-key captions">&hellip;</span> — 活跃密钥</p>
					<p><span class="regular-key captions">&hellip;</span> — 普通密钥</p>
					<p><span class="memo-key captions">&hellip;</span> — 备注密钥</p>

					<p>请立即保存您的密钥！</p>
				</div>

				<hr>
				<p>
					<label class="input-descr">
						<span class="input-caption">新账户：</span>
						<input type="text" name="invite-create-account-login" class="simple-rounded">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">邀请：</span>
						<input type="password" name="invite-create-account-secret-key" class="simple-rounded" placeholder="5K...">
					</label>
				</p>
				<p class="red invite-create-account-available"></p>
				<p class="red invite-create-account-error"></p>
				<p>
					<label class="check">创建后立即将此账户连接到钱包<input type="checkbox" name="invite-create-account-connect" checked="checked"><span class="mark"></span></label>
				</p>
				<p class="green invite-create-account-connected hidden">账户已连接到此钱包。</p>
				<p>
					<input class="invite-create-account-action blue-button captions" type="button" value="创建">
					<span class="submit-button-ring" rel="invite-create-account"></span>
					<span class="icon icon-margin hidden icon-color-blue icon-check" rel="invite-create-account"></span>
				</p>
				<div class="addon captions">
					<h3>提示</h3>
					<p>要匿名创建账户，请使用与您无关的邀请（支票）。使用支票创建账户不需要用您的账户密钥签署交易。</p>
				</div>
				<div class="invite-account-keys hidden">
					<h3 class="left">恭喜！</h3>

					<p>创建的账户：<span class="green account-login"></span></p>

					<p>密钥：</p>

					<p><span class="master-key captions">&hellip;</span> — 主密钥或所有者密钥</p>
					<p><span class="active-key captions">&hellip;</span> — 活跃密钥</p>
					<p><span class="regular-key captions">&hellip;</span> — 普通密钥</p>
					<p><span class="memo-key captions">&hellip;</span> — 备注密钥</p>

					<p>请立即保存您的密钥！</p>
				</div>
				<hr>
				<p>
					<label class="input-descr">
					<span class="input-caption">新账户（免费，工作量证明）：</span>
					<input type="text" name="pow-create-account-login" class="simple-rounded">
					</label>
				</p>
				<p class="red pow-create-account-available"></p>
				<p class="red pow-create-account-error"></p>
				<p>
					<label class="check">创建后将此账户连接到钱包<input type="checkbox" name="pow-create-account-connect" checked="checked"><span class="mark"></span></label>
				</p>
				<p class="green pow-create-account-connected hidden">账户已连接到钱包。</p>
				<p>
					<input class="pow-create-account-action blue-button captions" type="button" value="创建免费账户">
					<span class="submit-button-ring" rel="pow-create-account"></span>
					<span class="icon icon-margin hidden icon-color-blue icon-check" rel="pow-create-account"></span>
				</p>
				<div class="addon captions">
					<h3>提示</h3><p>通过工作量证明免费创建账户（无需邀请，无需验证码）。钱包会计算一个简短的证明并通过 start.viz.world 注册账户。大约需要 1–2 分钟。</p>
				</div>
				<div class="pow-account-keys hidden">
					<h3 class="left">恭喜！</h3>
					<p>已创建账户： <span class="green account-login"></span></p>
					<p>密钥：</p>
					<p><span class="master-key captions">&hellip;</span> &mdash; master</p>
					<p><span class="active-key captions">&hellip;</span> &mdash; active</p>
					<p><span class="regular-key captions">&hellip;</span> &mdash; regular</p>
					<p><span class="memo-key captions">&hellip;</span> &mdash; memo</p>
					<p>请立即保存密钥！文件 viz-registration.txt 已下载。</p>
				</div>

				<p><hr><a data-href="/account/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-create-subaccount" data-title="创建子账户">
			<div class="card">
				<h3>创建子账户</h3>
				<div class="account-balance captions">
					<div>余额：<span rel="token">&hellip;</span> viz</div>
					<div>可用资本：<span rel="available_shares">&hellip;</span> viz</div>
				</div>
				<p>
					<label class="input-descr">
						<span class="input-caption">新子账户：</span>
						<input type="text" name="create-subaccount-login" class="simple-rounded">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">从余额中转出：</span>
						<input type="text" name="create-subaccount-token-amount" class="simple-rounded" placeholder="1.00 viz" value="1.00 viz">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">委托资本：</span>
						<input type="text" name="create-subaccount-shares-amount" class="simple-rounded" placeholder="10.00 viz">
					</label>
				</p>
				<p class="red create-subaccount-available"></p>
				<p class="red create-subaccount-error"></p>
				<p>
					<label class="check">创建后立即将此账户连接到钱包<input type="checkbox" name="create-subaccount-connect" checked="checked"><span class="mark"></span></label>
				</p>
				<p class="green create-subaccount-connected hidden">账户已连接到此钱包。</p>
				<p>
					<input class="create-subaccount-action blue-button captions" type="button" value="创建">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
				</p>
				<div class="addon captions">
					<h3>提示</h3>
					<p>创建的子账户将具有后缀 <strong>.</strong><span class="current_user bold"></span></p>
					<p>要创建子账户，您必须向其转账至少 <span class="median-props" rel="account_creation_fee">1.00 viz</span> 或委托至少 <span class="median-props" rel="create_account_delegation_fee">10.00 viz</span> 的资本。</p>
				</div>
				<div class="account-keys hidden">
					<h3 class="left">恭喜！</h3>

					<p>创建的账户：<span class="green account-login"></span></p>

					<p>密钥：</p>

					<p><span class="master-key captions">&hellip;</span> — 主密钥或所有者密钥</p>
					<p><span class="active-key captions">&hellip;</span> — 活跃密钥</p>
					<p><span class="regular-key captions">&hellip;</span> — 普通密钥</p>
					<p><span class="memo-key captions">&hellip;</span> — 备注密钥</p>

					<p>请立即保存您的密钥！</p>
				</div>

				<p><hr><a data-href="/account/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-buy-short-account" data-title="双字符账户">
			<div class="card">
				<h3>双字符账户</h3>
				<div class="account-balance captions">
					<div>余额：<span rel="token">&hellip;</span> viz</div>
				</div>
				<div class="buy-short-account-confirmation section">
					<p>
						<label class="input-descr">
							<span class="input-caption">账户名：</span>
							<input type="text" name="buy-short-account-login" class="simple-rounded" disabled>
						</label>
					</p>
					<p>
						<label class="input-descr">
							<span class="input-caption">账户价格：</span>
							<input type="text" name="buy-short-account-offer-price" class="simple-rounded" disabled>
						</label>
					</p>
					<p>
						<label class="input-descr">
							<span class="input-caption">额外转入资本：</span>
							<input type="text" name="buy-short-account-token-to-shares" class="simple-rounded" placeholder="1.00 viz">
						</label>
					</p>
					<p class="red buy-short-account-error"></p>
					<p>
						<input class="buy-short-account-action blue-button captions" type="button" value="确认购买">
						<span class="submit-button-ring"></span>
						<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
					</p>
					<div class="addon captions">
						<h3>提示</h3>
						<p>购买后，该账户将拥有一个用于所有操作类型的私钥，要分离它们，请使用 <a data-href="/settings/reset-access/">密钥重置</a>（您可以在购买一小时后执行）。</p>
					</div>
					<div class="account-keys hidden">
						<h3 class="left">恭喜！</h3>

						<p>购买的账户：<span class="green account-login"></span></p>

						<p>密钥：</p>

						<p><span class="master-key captions">&hellip;</span> — 主密钥或所有者密钥</p>
						<p><span class="active-key captions">&hellip;</span> — 活跃密钥</p>
						<p><span class="regular-key captions">&hellip;</span> — 普通密钥</p>
						<p><span class="memo-key captions">&hellip;</span> — 备注密钥</p>

						<p>请立即保存您的密钥！</p>
					</div>

					<p><hr><a data-href="/account/buy-short-account/">%%default_return_link%%</a></p>
				</div>
				<div class="accounts-on-sale section table-view captions">
					<p>双字符账户的销售资金将转入 VIZ DAO。</p>
					<p>
						<label>
							<input name="account-filter" class="simple-rounded simple-rounded-size">
							— 按账户名筛选
						</label>
					</p>
					<div class="table-header columns-view">
						<div class="column-view column-4">账户</div>
						<div class="column-view column-flex">价格</div>
					</div>
					<div class="table-data"></div>
					<div class="table-footer"></div>

					<p><hr><a data-href="/account/">%%default_return_link%%</a></p>
				</div>
			</div>
		</div>
		<div class="page page-buy-account" data-title="购买账户">
			<div class="card">
				<h3>购买账户</h3>
				<div class="account-balance captions">
					<div>余额：<span rel="token">&hellip;</span> viz</div>
				</div>
				<div class="buy-account-confirmation section">
					<p>
						<label class="input-descr">
							<span class="input-caption">账户名：</span>
							<input type="text" name="buy-account-login" class="simple-rounded" disabled>
						</label>
					</p>
					<p>
						<label class="input-descr">
							<span class="input-caption">账户价格：</span>
							<input type="text" name="buy-account-offer-price" class="simple-rounded" disabled>
						</label>
					</p>
					<p>
						<label class="input-descr">
							<span class="input-caption">额外转入资本：</span>
							<input type="text" name="buy-account-token-to-shares" class="simple-rounded" placeholder="1.00 viz">
						</label>
					</p>
					<p class="red buy-account-error"></p>
					<p>
						<input class="buy-account-action blue-button captions" type="button" value="确认购买">
						<span class="submit-button-ring"></span>
						<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
					</p>
					<div class="addon captions">
						<h3>提示</h3>
						<p>购买后，该账户将拥有一个用于所有操作类型的私钥，要分离它们，请使用 <a data-href="/settings/reset-access/">密钥重置</a>（您可以在购买一小时后执行）。</p>
					</div>
					<div class="account-keys hidden">
						<h3 class="left">恭喜！</h3>

						<p>购买的账户：<span class="green account-login"></span></p>

						<p>密钥：</p>

						<p><span class="master-key captions">&hellip;</span> — 主密钥或所有者密钥</p>
						<p><span class="active-key captions">&hellip;</span> — 活跃密钥</p>
						<p><span class="regular-key captions">&hellip;</span> — 普通密钥</p>
						<p><span class="memo-key captions">&hellip;</span> — 备注密钥</p>

						<p>请立即保存您的密钥！</p>
					</div>

					<p><hr><a data-href="/account/buy-account/">%%default_return_link%%</a></p>
				</div>
				<div class="accounts-on-sale section table-view captions">
					<p>
						<label>
							<input name="account-filter" class="simple-rounded simple-rounded-size">
							— 按账户名筛选
						</label>
					</p>
					<p>
						<label>
							<select name="order" class="simple-rounded simple-rounded-size">
								<option value="+price" selected>价格升序</option>
								<option value="-price">价格降序</option>
							</select>
							— 排序方式
						</label>
					</p>
					<div class="table-header columns-view">
						<div class="column-view column-4">账户</div>
						<div class="column-view column-flex">价格</div>
					</div>
					<div class="table-data"></div>
					<div class="table-footer"></div>

					<p><hr><a data-href="/account/">%%default_return_link%%</a></p>
				</div>
			</div>
		</div>
		<div class="page page-buy-subaccount" data-title="购买子账户">
			<div class="card">
				<h3>购买子账户</h3>
				<div class="account-balance captions">
					<div>余额：<span rel="token">&hellip;</span> viz</div>
				</div>
				<div class="buy-subaccount-confirmation section">
					<p>
						<label class="input-descr">
							<span class="input-caption">子账户名（带有后缀 <strong>.</strong><span class="account-login bold"></span>）：</span>
							<input type="text" name="buy-subaccount-login" class="simple-rounded" data-suffix="">
						</label>
					</p>
					<p>
						<label class="input-descr">
							<span class="input-caption">价格：</span>
							<input type="text" name="buy-subaccount-offer-price" class="simple-rounded" disabled>
						</label>
					</p>
					<p>
						<label class="input-descr">
							<span class="input-caption">额外转入资本：</span>
							<input type="text" name="buy-subaccount-token-to-shares" class="simple-rounded" placeholder="1.00 viz">
						</label>
					</p>
					<p class="red buy-subaccount-error"></p>
					<p>
						<input class="buy-subaccount-action blue-button captions" type="button" value="确认购买">
						<span class="submit-button-ring"></span>
						<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
					</p>
					<div class="addon captions">
						<h3>提示</h3>
						<p>要购买子账户，您必须立即向其资本转入至少 <span class="median-props" rel="account_creation_fee">1 viz</span>。</p>
						<p>购买后，该账户将拥有一个用于所有操作类型的私钥，请使用 <a data-href="/settings/reset-access/">密钥重置</a> 来分离它们（您可以在购买一小时后执行）。</p>
					</div>
					<div class="account-keys hidden">
						<h3 class="left">恭喜！</h3>

						<p>购买的账户：<span class="green account-login"></span></p>

						<p>密钥：</p>

						<p><span class="master-key captions">&hellip;</span> — 主密钥或所有者密钥</p>
						<p><span class="active-key captions">&hellip;</span> — 活跃密钥</p>
						<p><span class="regular-key captions">&hellip;</span> — 普通密钥</p>
						<p><span class="memo-key captions">&hellip;</span> — 备注密钥</p>

						<p>请立即保存您的密钥！</p>
					</div>

					<p><hr><a data-href="/account/buy-subaccount/">%%default_return_link%%</a></p>
				</div>
				<div class="subaccounts-on-sale section table-view captions">
					<p>
						<label>
							<input name="subaccount-filter" class="simple-rounded simple-rounded-size">
							— 按账户名筛选
						</label>
					</p>
					<p>
						<label>
							<select name="order" class="simple-rounded simple-rounded-size">
								<option value="+price" selected>价格升序</option>
								<option value="-price">价格降序</option>
							</select>
							— 排序方式
						</label>
					</p>
					<div class="table-header columns-view">
						<div class="column-view column-4">账户</div>
						<div class="column-view column-flex">价格</div>
					</div>
					<div class="table-data"></div>
					<div class="table-footer"></div>

					<p><hr><a data-href="/account/">%%default_return_link%%</a></p>
				</div>
			</div>
		</div>
		<div class="page page-sell-account" data-title="出售账户">
			<div class="card">
				<h3>出售账户</h3>
				<p>注意！出售账户时，全部余额和资本将转移给买家。<br>您需要指定卖方账户，该账户将收到购买账户的付款。</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">待售账户：</span>
						<input type="text" name="set-account-login" class="simple-rounded">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">待售账户的主密钥：</span>
						<input type="password" name="set-account-master-key" class="simple-rounded" placeholder="5K...">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">账户价格：</span>
						<input type="text" name="set-account-price" class="simple-rounded" placeholder="0.00 viz">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">卖方账户：</span>
						<input type="text" name="set-account-seller" class="simple-rounded">
					</label>
				</p>
				<p><label class="radio color-red">挂牌出售<input type="radio" name="set-account-on-sale" value="true"><span class="mark"></span></label></p>
				<p><label class="radio color-red">从市场撤下<input type="radio" name="set-account-on-sale" value="false"><span class="mark"></span></label></p>
				<label class="check color-red fee-checkbox">当您申请出售账户时，您的钱包将被收取 <span class="median-props" rel="account_on_sale_fee">&hellip; viz</span> 的费用。<input type="checkbox" name="account-on-sale-fee"><span class="mark"></span></label>
				<p class="red sell-account-error"></p>
				<p class="green sell-account-success"></p>
				<p>
					<input class="sell-account-action blue-button captions" type="button" value="确认">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
				</p>
				<div class="addon captions">
					<h3>提示</h3>
					<p>账户将在提交申请 7 天后挂牌出售。这是防止出售被盗账户的必要措施。</p>
				</div>
				<p><hr><a data-href="/account/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-sell-subaccount" data-title="出售子账户">
			<div class="card">
				<h3>出售子账户</h3>
				<p>注意！出售子账户时，买家将能够选择账户名称。<br>您需要指定卖方账户，该账户将收到购买账户的付款。</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">提供子账户出售的账户：</span>
						<input type="text" name="set-subaccount-login" class="simple-rounded">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">主密钥：</span>
						<input type="password" name="set-subaccount-master-key" class="simple-rounded" placeholder="5K...">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">每个子账户的价格：</span>
						<input type="text" name="set-subaccount-price" class="simple-rounded" placeholder="0.00 viz">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">卖方账户：</span>
						<input type="text" name="set-subaccount-seller" class="simple-rounded">
					</label>
				</p>
				<p><label class="radio color-red">在市场上提供子账户<input type="radio" name="set-subaccount-on-sale" value="true"><span class="mark"></span></label></p>
				<p><label class="radio color-red">从市场撤下子账户<input type="radio" name="set-subaccount-on-sale" value="false"><span class="mark"></span></label></p>
				<label class="check color-red fee-checkbox">当您申请出售子账户时，您的钱包将被收取 <span class="median-props" rel="subaccount_on_sale_fee">&hellip; viz</span> 的费用。<input type="checkbox" name="subaccount-on-sale-fee"><span class="mark"></span></label>
				<p class="red sell-subaccount-error"></p>
				<p class="green sell-subaccount-success"></p>
				<p>
					<input class="sell-subaccount-action blue-button captions" type="button" value="确认">
					<span class="submit-button-ring"></span>
					<span class="icon icon-margin hidden icon-color-blue icon-check"></span>
				</p>

				<p><hr><a data-href="/account/">%%default_return_link%%</a></p>
			</div>
		</div>
	`,
	preset_view_pm_title:'预测市场',
	// PM section (#52) strings
	pm_amount:'金额',
	pm_bet_amount_invalid:'请输入有效金额。',
	pm_bet_error:'下注失败',
	pm_bet_success:'下注成功！',
	pm_betting_closed:'该市场已停止下注。',
	pm_betting_until:'下注截止',
	pm_dispute:'争议',
	pm_dispute_create:'发起争议',
	pm_dispute_error:'争议失败',
	pm_dispute_hint:'如果您不同意市场的结算方式，可发起争议。',
	pm_dispute_proposed:'提议结果',
	pm_dispute_reason:'理由 / 证据',
	pm_dispute_success:'争议已发起！',
	pm_dispute_uphold:'维持原结果',
	pm_dispute_void:'作废 / 无效',
	pm_dispute_vote:'争议投票',
	pm_dispute_vote_bad:'请输入有效权重。',
	pm_dispute_vote_error:'投票失败',
	pm_dispute_vote_outcome:'投票结果',
	pm_dispute_vote_success:'投票已提交！',
	pm_dispute_vote_weight:'权重 %',
	pm_vote_min_vesting_notice:'投票所需的最低有效 vesting：',
	pm_load_more:'加载更多',
	pm_memo:'备注（可选）',
	pm_my_positions:'我的持仓',
	pm_no_completed:'暂无已完成持仓。',
	pm_open:'打开',
	pm_pool_disabled:'流动性资金池目前在链上已停用。',
	pm_pool_state:'资金池状态',
	pm_pool_total:'总价值',
	pm_pool_free:'空闲',
	pm_pool_allocated:'已部署',
	pm_pool_earned:'已赚手续费',
	pm_pool_lock:'锁定期',
	pm_pool_days:'天',
	pm_pool_penalty:'紧急提取罚金（针对收益）',
	pm_pool_your:'您的仓位',
	pm_pool_no_position:'您在资金池中暂无仓位。',
	pm_pool_shares:'份额',
	pm_pool_principal:'本金',
	pm_pool_value:'当前价值',
	pm_pool_status:'状态',
	pm_pool_locked_until:'锁定至',
	pm_pool_unlocked:'已解锁',
	pm_pool_emergency_now:'立即紧急退出',
	pm_pool_penalty_short:'罚金',
	pm_pool_deposit:'存入',
	pm_pool_amount:'金额 (VIZ)',
	pm_pool_available:'可用',
	pm_pool_deposit_btn:'存入',
	pm_pool_withdraw:'提取',
	pm_pool_wd_shares:'份额（0 = 全部）',
	pm_pool_you_have:'您拥有',
	pm_pool_withdraw_btn:'提取',
	pm_pool_locked_hint:'您的存款已锁定。可通过紧急提取立即取回全部；罚金仅针对已累积收益（绝不触及本金）。',
	pm_pool_emergency_btn:'紧急提取',
	pm_pool_error:'操作失败',
	pm_pool_amount_invalid:'请输入有效金额。',
	pm_pool_deposit_ok:'已存入资金池。',
	pm_pool_withdraw_ok:'提取已提交。',
	pm_pool_emergency_confirm:'现在紧急提取？罚金仅针对已累积奖励（绝不触及本金）。若资金池当前无空闲余额，提取将进入队列，随资金回流分批支付。',
	pm_pool_pending:'等待提取',
	pm_pool_queue_note:'若资金池当前无空闲余额，提取将进入队列，随市场资金回流分批支付——资金池绝不会支付超过其持有的额度。',
	pm_pool_emergency_warn:'解锁前紧急退出。罚金仅针对累积奖励，绝不触及本金。请输入要退出的份额（0 = 全部）。',
	pm_pool_queued_notice:'你有一笔排队中的提取',
	pm_pool_queued_tail:'将随资金回流自动（先进先出）支付。',
	pm_outcome:'结果',
	pm_payout:'赔付',
	pm_place_bet:'下注',
	pm_pick_outcome:'选择下注的结果：',
	pm_shares:'份额',
	pm_source:'来源',
	pm_rules:'规则',
	pm_volume:'下注量',
	pm_status_active:'进行中',
	pm_status_awaiting:'等待结算',
	pm_status_closed:'已关闭',
	pm_status_resolved:'已结算',
	pm_yes:'是',
	pm_no:'否',
	pm_options_n:'{n} 个选项',
	pm_closes:'截止',
	pm_closed_lc:'已关闭',
	pm_open_ended:'无期限',
	pm_soon:'即将',
	pm_in_hours:'{n}小时后',
	pm_in_days:'{n}天后',
	pm_submit:'提交',
	pm_to_account:'接收账户',
	pm_transfer:'转移',
	pm_transfer_error:'转移失败',
	pm_transfer_fill:'请填写接收方和份额。',
	pm_transfer_send:'发送',
	pm_transfer_success:'持仓已转移！',
	pm_transfer_title:'转移持仓',
	pm_you_have:'您拥有',
	// wallet encryption (#optional crypto container) strings
	enc_title:'钱包加密',
	enc_info:'可选：用口令将密钥和账户加密存入加密容器（任意字符，建议多于6位）。口令仅保存在内存中并在加载时询问。请备份您的密钥——遗失口令无法恢复。',
	enc_state_off:'加密已关闭（密钥以明文保存在本设备）。',
	enc_state_on:'加密已开启（密钥保存在加密容器中）。',
	enc_pass:'口令',
	enc_pass_repeat:'重复口令',
	enc_enable:'开启加密',
	enc_disable:'关闭加密',
	enc_enabled:'加密已开启。',
	enc_disabled:'加密已关闭。',
	enc_too_short:'口令太短。',
	enc_mismatch:'两次口令不一致。',
	enc_short_confirm:'口令较短（建议多于6位）。继续吗？',
	enc_fail:'加密失败',
	enc_wrong:'口令错误。',
	enc_change:'更改口令',
	enc_pass_current:'当前口令',
	enc_pass_new:'新口令',
	enc_pass_changed:'口令已更改。',
	keys_wrong_pass:'口令错误。',
	keys_export_empty:'没有可导出的内容。',
	keys_export_done:'已导出密钥：',
	keys_import_added:'已添加',
	keys_import_over:'已覆盖',
	keys_import_skipped:'已跳过',
	keys_import_invalid:'无效',
	pk_unlock:'用指纹解锁',
	pk_or_pass:'或输入口令：',
	pk_unlock_fail:'指纹解锁失败。请使用口令。',
	pk_unsupported:'此设备/浏览器不支持 passkey。',
	pk_need_enc:'请先启用加密并解锁钱包。',
	pk_enabled:'指纹解锁已启用。',
	pk_disabled:'指纹解锁已禁用。',
	pk_fail:'passkey 设置失败',
	pk_reenable:'请重新启用指纹解锁。',
	keys_cont_novault:'未找到加密容器。',
	keys_cont_exported:'加密容器已导出。',
	keys_cont_exported_plain:'已导出明文容器（加密未启用）。',
	keys_cont_empty:'请粘贴容器 JSON。',
	keys_cont_badjson:'容器 JSON 无效。',
	keys_cont_wrongpass:'容器口令错误。',
	keys_cont_imported:'已导入账户 — 新增：',
	keys_cont_updated:'更新：',
	enc_unlock_title:'钱包已加密',
	enc_unlock_hint:'请输入口令以解锁您的账户。',
	enc_unlock:'解锁',
	enc_forget:'忘记钱包（清除加密数据）',
	enc_forget_confirm:'从本设备清除加密钱包？没有备份的账户将丢失。',
	preset_view_pm:`
		<div class="page page-index">
			<div class="card transparent">
				<p><label class="input-descr"><span class="input-caption">筛选：</span><input type="text" name="pm-filter" class="simple-rounded wide" placeholder="按标题筛选"></label></p>
				<p><label class="input-descr"><span class="input-caption">排序：</span><select name="pm-sort" class="simple-rounded wide"><option value="expiration">即将截止</option><option value="newest">最新优先</option><option value="oldest">最早优先</option></select></label></p>
				<div class="table-view captions">
					<div class="table-header">
						<h3 class="captions">预测市场 <span class="loading">%%default_loading%%</span></h3>
					</div>
					<div class="table-data pm-markets-list"></div>
					<div class="table-footer">
						<a class="inline-button pm-load-more-action">%%default_loading_more%%</a>
					</div>
				</div>
			</div>
		</div>
		<div class="page page-market">
			<div class="card">
				<div class="pm-market-detail captions"></div>
				<p><hr><a data-href="/pm/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-completed">
			<div class="card">
				<div class="table-view captions">
					<div class="table-header">
						<h3>我的已完成市场 <span class="loading">%%default_loading%%</span></h3>
					</div>
					<div class="table-data pm-completed-list"></div>
				</div>
				<p><hr><a data-href="/pm/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-pool">
			<div class="card">
				<h3 class="captions">流动性资金池</h3>
				<div class="addon captions">
					<h3>提示</h3>
					<p>将 VIZ 存入共享的惰性流动性池。您的资金为各预测市场提供做市流动性，并赚取交易手续费与杠杆利息的份额。</p>
					<p>收益持续累积并计入您的仓位价值。存款会锁定一段固定期限；解锁后可进行计划提取。</p>
					<p>解锁前的紧急提取会立即取回资金，但会对已累积收益收取罚金——绝不触及本金。池内资金承担做市风险，收益不作保证。</p>
				</div>
				<div class="pm-pool-box captions"><p class="center"><span class="submit-button-ring" style="display:inline-block"></span></p></div>
				<p><hr><a data-href="/pm/">%%default_return_link%%</a></p>
			</div>
		</div>
	`,
	preset_view_multisig:`
		<div class="page page-index">
			<div class="card transparent">
				<div class="wide-buttons captions"><a class="wide-button color-blue" data-href="/multisig/create/">%%ms_create_button%%</a></div>
				<div class="section table-view captions">
					<div class="table-header"><h3 class="captions">%%ms_list_title%%</h3></div>
					<div class="table-data ms-list"><p class="center"><span class="submit-button-ring" style="display:inline-block"></span></p></div>
				</div>
				<p><hr><a data-href="/assets/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-create">
			<div class="card">
				<h3 class="captions">%%ms_create_title%%</h3>
				<label class="input-descr"><span class="input-caption">%%ms_f_title%%</span><input type="text" name="ms-title" class="simple-rounded" autocomplete="off"></label>
				<label class="input-descr"><span class="input-caption">%%ms_f_memo%%</span><input type="text" name="ms-memo" class="simple-rounded" autocomplete="off"></label>
				<label class="input-descr"><span class="input-caption">%%ms_f_expiration%%</span><input type="datetime-local" name="ms-expiration" class="simple-rounded"></label>
				<label class="input-descr"><span class="input-caption">%%ms_f_optype%%</span><select name="ms-optype" class="simple-rounded simple-rounded-size"><option value="transfer">%%ms_op_transfer%%</option><option value="account_update">%%ms_op_account_update%%</option><option value="account_metadata">%%ms_op_account_metadata%%</option><option value="custom">%%ms_op_custom%%</option><option value="delegate_vesting_shares">%%ms_op_delegate%%</option><option value="award">%%ms_op_award%%</option><option value="account_validator_vote">%%ms_op_validator_vote%%</option><option value="account_validator_proxy">%%ms_op_validator_proxy%%</option><option value="set_reward_sharing">%%ms_op_reward_sharing%%</option><option value="committee_worker_create_request">%%ms_op_committee_create%%</option><option value="committee_vote_request">%%ms_op_committee_vote%%</option><option value="pm_lazy_deposit">%%ms_op_pool_deposit%%</option><option value="pm_lazy_withdraw">%%ms_op_pool_withdraw%%</option><option value="validator_update">%%ms_op_validator_update%%</option><option value="account_create">%%ms_op_account_create%%</option><option value="set_account_price">%%ms_op_account_price%%</option><option value="set_subaccount_price">%%ms_op_subaccount_price%%</option></select></label>
				<div class="ms-op ms-op-transfer">
					<label class="input-descr"><span class="input-caption">%%ms_t_from%%</span><input type="text" name="ms-t-from" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_t_to%%</span><input type="text" name="ms-t-to" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_t_amount%%</span><input type="text" name="ms-t-amount" class="simple-rounded" autocomplete="off" inputmode="decimal"></label>
					<label class="input-descr"><span class="input-caption">%%ms_t_memo%%</span><input type="text" name="ms-t-memo" class="simple-rounded" autocomplete="off"></label>
				</div>
				<div class="ms-op ms-op-account_update" style="display:none">
					<label class="input-descr"><span class="input-caption">%%ms_au_account%%</span><input type="text" name="ms-au-account" class="simple-rounded" autocomplete="off"></label>
					<p class="grey small">%%ms_au_hint%%</p>
					<label class="input-descr"><span class="input-caption">%%ms_au_threshold%%</span><input type="text" name="ms-au-threshold" class="simple-rounded" autocomplete="off" inputmode="numeric"></label>
					<div class="input-caption">%%ms_au_auths%%</div>
					<div class="ms-auths"></div>
					<p><a class="inline-button ms-auth-add">%%ms_au_add_auth%%</a> <a class="inline-button ms-au-load">%%ms_au_load%%</a></p>
				</div>
				<div class="ms-op ms-op-account_metadata" style="display:none">
					<label class="input-descr"><span class="input-caption">%%ms_am_account%%</span><input type="text" name="ms-am-account" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_am_json%%</span><textarea name="ms-am-json" class="simple-rounded" rows="4" autocomplete="off" spellcheck="false"></textarea></label>
					<p class="grey small">%%ms_am_hint%%</p>
				</div>
				<div class="ms-op ms-op-custom" style="display:none">
					<label class="input-descr"><span class="input-caption">%%ms_c_id%%</span><input type="text" name="ms-c-id" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_c_json%%</span><textarea name="ms-c-json" class="simple-rounded" rows="4" autocomplete="off" spellcheck="false"></textarea></label>
					<label class="input-descr"><span class="input-caption">%%ms_c_active%%</span><input type="text" name="ms-c-active" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_c_regular%%</span><input type="text" name="ms-c-regular" class="simple-rounded" autocomplete="off"></label>
					<p class="grey small">%%ms_c_hint%%</p>
				</div>
				<div class="ms-op ms-op-delegate_vesting_shares" style="display:none">
					<label class="input-descr"><span class="input-caption">%%ms_actor%%</span><input type="text" name="ms-dg-delegator" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_dg_delegatee%%</span><input type="text" name="ms-dg-delegatee" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_dg_shares%%</span><input type="text" name="ms-dg-shares" class="simple-rounded" autocomplete="off" inputmode="decimal"></label>
				</div>
				<div class="ms-op ms-op-award" style="display:none">
					<label class="input-descr"><span class="input-caption">%%ms_actor%%</span><input type="text" name="ms-aw-initiator" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_aw_receiver%%</span><input type="text" name="ms-aw-receiver" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_aw_energy%%</span><input type="text" name="ms-aw-energy" class="simple-rounded" autocomplete="off" inputmode="decimal"></label>
					<label class="input-descr"><span class="input-caption">%%ms_t_memo%%</span><input type="text" name="ms-aw-memo" class="simple-rounded" autocomplete="off"></label>
				</div>
				<div class="ms-op ms-op-account_validator_vote" style="display:none">
					<label class="input-descr"><span class="input-caption">%%ms_actor%%</span><input type="text" name="ms-vv-account" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_vv_validator%%</span><input type="text" name="ms-vv-validator" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_vv_approve%%</span><select name="ms-vv-approve" class="simple-rounded simple-rounded-size"><option value="1">%%ms_vv_yes%%</option><option value="0">%%ms_vv_no%%</option></select></label>
				</div>
				<div class="ms-op ms-op-account_validator_proxy" style="display:none">
					<label class="input-descr"><span class="input-caption">%%ms_actor%%</span><input type="text" name="ms-vp-account" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_vp_proxy%%</span><input type="text" name="ms-vp-proxy" class="simple-rounded" autocomplete="off"></label>
				</div>
				<div class="ms-op ms-op-set_reward_sharing" style="display:none">
					<label class="input-descr"><span class="input-caption">%%ms_actor%%</span><input type="text" name="ms-rs-owner" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_rs_rate%%</span><input type="text" name="ms-rs-rate" class="simple-rounded" autocomplete="off" inputmode="decimal"></label>
				</div>
				<div class="ms-op ms-op-committee_worker_create_request" style="display:none">
					<label class="input-descr"><span class="input-caption">%%ms_actor%%</span><input type="text" name="ms-cc-creator" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_cc_url%%</span><input type="text" name="ms-cc-url" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_cc_worker%%</span><input type="text" name="ms-cc-worker" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_cc_min%%</span><input type="text" name="ms-cc-min" class="simple-rounded" autocomplete="off" inputmode="decimal"></label>
					<label class="input-descr"><span class="input-caption">%%ms_cc_max%%</span><input type="text" name="ms-cc-max" class="simple-rounded" autocomplete="off" inputmode="decimal"></label>
					<label class="input-descr"><span class="input-caption">%%ms_cc_duration%%</span><input type="text" name="ms-cc-duration" class="simple-rounded" autocomplete="off" inputmode="numeric"></label>
				</div>
				<div class="ms-op ms-op-committee_vote_request" style="display:none">
					<label class="input-descr"><span class="input-caption">%%ms_actor%%</span><input type="text" name="ms-cv-voter" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_cv_reqid%%</span><input type="text" name="ms-cv-reqid" class="simple-rounded" autocomplete="off" inputmode="numeric"></label>
					<label class="input-descr"><span class="input-caption">%%ms_cv_percent%%</span><input type="text" name="ms-cv-percent" class="simple-rounded" autocomplete="off" inputmode="decimal"></label>
				</div>
				<div class="ms-op ms-op-pm_lazy_deposit" style="display:none">
					<label class="input-descr"><span class="input-caption">%%ms_actor%%</span><input type="text" name="ms-pd-account" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_pd_amount%%</span><input type="text" name="ms-pd-amount" class="simple-rounded" autocomplete="off" inputmode="decimal"></label>
				</div>
				<div class="ms-op ms-op-pm_lazy_withdraw" style="display:none">
					<label class="input-descr"><span class="input-caption">%%ms_actor%%</span><input type="text" name="ms-pw-account" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_pw_shares%%</span><input type="text" name="ms-pw-shares" class="simple-rounded" autocomplete="off" inputmode="decimal"></label>
					<label class="input-descr"><span class="input-caption">%%ms_pw_emergency%%</span><select name="ms-pw-emergency" class="simple-rounded simple-rounded-size"><option value="0">%%ms_pw_planned%%</option><option value="1">%%ms_pw_emg%%</option></select></label>
				</div>
				<div class="ms-op ms-op-validator_update" style="display:none">
					<label class="input-descr"><span class="input-caption">%%ms_actor%%</span><input type="text" name="ms-vu-owner" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_vu_url%%</span><input type="text" name="ms-vu-url" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_vu_key%%</span><input type="text" name="ms-vu-key" class="simple-rounded" autocomplete="off"></label>
				</div>
				<div class="ms-op ms-op-account_create" style="display:none">
					<label class="input-descr"><span class="input-caption">%%ms_actor%%</span><input type="text" name="ms-ac-creator" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_ac_name%%</span><input type="text" name="ms-ac-name" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_ac_key%%</span><input type="text" name="ms-ac-key" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_ac_fee%%</span><input type="text" name="ms-ac-fee" class="simple-rounded" autocomplete="off" inputmode="decimal"></label>
					<label class="input-descr"><span class="input-caption">%%ms_ac_delegation%%</span><input type="text" name="ms-ac-delegation" class="simple-rounded" autocomplete="off" inputmode="decimal"></label>
				</div>
				<div class="ms-op ms-op-set_account_price" style="display:none">
					<p class="grey small">%%ms_sale_master_hint%%</p>
					<label class="input-descr"><span class="input-caption">%%ms_actor%%</span><input type="text" name="ms-sap-account" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_sap_seller%%</span><input type="text" name="ms-sap-seller" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_sap_price%%</span><input type="text" name="ms-sap-price" class="simple-rounded" autocomplete="off" inputmode="decimal"></label>
					<label class="input-descr"><span class="input-caption">%%ms_onsale%%</span><select name="ms-sap-onsale" class="simple-rounded simple-rounded-size"><option value="1">%%ms_onsale_yes%%</option><option value="0">%%ms_onsale_no%%</option></select></label>
				</div>
				<div class="ms-op ms-op-set_subaccount_price" style="display:none">
					<p class="grey small">%%ms_sale_master_hint%%</p>
					<label class="input-descr"><span class="input-caption">%%ms_actor%%</span><input type="text" name="ms-ssp-account" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_sap_seller%%</span><input type="text" name="ms-ssp-seller" class="simple-rounded" autocomplete="off"></label>
					<label class="input-descr"><span class="input-caption">%%ms_sap_price%%</span><input type="text" name="ms-ssp-price" class="simple-rounded" autocomplete="off" inputmode="decimal"></label>
					<label class="input-descr"><span class="input-caption">%%ms_onsale%%</span><select name="ms-ssp-onsale" class="simple-rounded simple-rounded-size"><option value="1">%%ms_onsale_yes%%</option><option value="0">%%ms_onsale_no%%</option></select></label>
				</div>
				<p class="red ms-create-error"></p>
				<p class="green ms-create-success"></p>
				<p><input class="ms-create-action blue-button captions" type="button" value="%%ms_create_submit%%"><span class="submit-button-ring"></span><span class="icon icon-margin hidden icon-color-blue icon-check"></span></p>
				<p><hr><a data-href="/multisig/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-view">
			<div class="card">
				<div class="ms-detail captions"><p class="center"><span class="submit-button-ring" style="display:inline-block"></span></p></div>
				<p><hr><a data-href="/multisig/">%%default_return_link%%</a></p>
			</div>
		</div>
	`,
	preset_view_market:`
		<div class="page page-index">
			<div class="card transparent">
				<h3 class="adaptive-show-block">市场</h3>
				<div class="columns-view">
					<!--
						<div class="column column-4 shadow">
							<h4 class="center captions">Viz</h4>
							<div class="icon icon-wide icon-100px icon-color-red icon-send-token-long"></div>
							<div class="wide-buttons size3 captions">
								<a class="wide-button color-red" data-href="/market/deposit/">充值</a>
							</div>
						</div>
					-->
					<div class="column column-3 shadow grid">
						<h4 class="center captions">订阅</h4>
						<!--<div class="icon icon-wide icon-100px icon-color-red icon-paid-subscription"></div>-- >
						<div class="wide-buttons captions">
							<a class="wide-button color-red" data-href="/market/paid-subscriptions/">搜索</a>
							<a class="wide-button color-red" data-href="/market/active-paid-subscriptions/">管理</a>
							<a class="wide-button color-red create-edit-paid-subscribe-caption" data-href="/market/create-paid-subscribe/">创建</a>
						</div>
					</div>
					<div class="column column-3 shadow grid buy-account-column">
						<h4 class="center captions">购买账户</h4>
						<!--<div class="icon icon-wide icon-100px icon-color-red icon-buy-account"></div>-->
						<div class="wide-buttons captions">
							<a class="wide-button color-red" data-href="/account/buy-short-account/">双字符</a>
							<a class="wide-button color-red" data-href="/account/buy-account/">账户</a>
							<a class="wide-button color-red" data-href="/account/buy-subaccount/">子账户</a>
						</div>
					</div>
					<div class="column column-3 shadow grid sell-account-column">
						<h4 class="center captions">出售账户</h4>
						<!--<div class="icon icon-wide icon-100px icon-color-red icon-buy-subaccount"></div>-->
						<div class="wide-buttons captions">
							<a class="wide-button color-red" data-href="/account/sell-account/">账户</a>
							<a class="wide-button color-red" data-href="/account/sell-subaccount/">子账户</a>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="page page-paid-subscriptions" data-title="可用订阅概览">
			<div class="card">
				<div class="section view-paid-subscription">
					<h3>与订阅提供者 <span class="provider-account bold"></span> 的协议</h3>
					<div class="account-balance captions">
						<div>余额：<span rel="token">&hellip;</span> viz</div>
					</div>
					<div class="edit-paid-subscription"></div>
					<p><hr><a data-href="/market/">%%default_return_link%%</a></p>
				</div>
				<div class="section view-paid-subscriptions">
					<h3>可用订阅概览</h3>
					<div class="table-view captions">
						<p>
							<label>
								<input name="provider-filter" class="simple-rounded simple-rounded-size">
								— 按提供者搜索
							</label>
						</p>
						<p>
							<label>
								<input name="descr-filter" class="simple-rounded simple-rounded-size">
								— 按订阅链接搜索
							</label>
						</p>
						<p>
							<label>
								<select name="order" class="simple-rounded">
									<option value="+provider" selected>提供者账户升序</option>
									<option value="-provider">提供者账户降序</option>
									<option value="+amount">价格升序</option>
									<option value="-amount">价格降序</option>
								</select>
								— 排序方式
							</label>
						</p>
						<div class="table-header">
							<div class="columns-view adaptive-hide-flex">
								<div class="column-view column-flex"></div>
								<!--
								<div class="column-view column-4">Provider</div>
									<div class="column-view column-6">Period</div>
									<div class="column-view column-6">Levels</div>
									<div class="column-view column-6">Amount</div>
								<div class="column-view column-flex">Information</div>
								-->
							</div>
							<div class="columns-view adaptive-show-flex">
								<div class="column-view column-flex"></div>
							</div>
						</div>
						<div class="table-data"></div>
						<div class="table-footer"></div>
					</div>
					<p><hr><a data-href="/market/">%%default_return_link%%</a></p>
				</div>
			</div>
		</div>
		<div class="page page-active-paid-subscriptions" data-title="管理订阅">
			<div class="card">
				<h3>管理订阅</h3>
				<div class="account-balance captions">
					<div>余额：<span rel="token">&hellip;</span> viz</div>
				</div>
				<p>账户 <span class="current_user bold"></span> 的活跃订阅。</p>
				<div class="active-paid-subscriptions">
					<div class="table-view captions">
						<div class="table-header">
							<div class="columns-view adaptive-hide-flex">
								<div class="column-view column-5">提供者</div>
								<div class="column-view column-5">周期</div>
								<div class="column-view column-5">级别</div>
								<div class="column-view column-5">金额</div>
								<div class="column-view column-flex">续订日期</div>
							</div>
							<div class="columns-view adaptive-show-flex">
								<div class="column-view column-flex"></div>
							</div>
						</div>
						<div class="table-data"></div>
						<div class="table-footer"></div>
					</div>
				</div>
				<div class="addon captions">
					<h3>提示</h3>
					<p>如果在续订（订阅自动续订）时，您的钱包余额不足，订阅将停止并移至非活跃列表。</p>
				</div>
				<a class="show-inactive-paid-subscriptions-action">显示非活跃订阅（已完成或已过期）</a>
				<div class="inactive-paid-subscriptions hidden">
					<h3>非活跃订阅</h3>
					<div class="table-view captions">
						<div class="table-header">
							<div class="columns-view adaptive-hide-flex">
								<div class="column-view column-5">提供者</div>
								<div class="column-view column-5">周期</div>
								<div class="column-view column-5">级别</div>
								<div class="column-view column-5">金额</div>
								<div class="column-view column-flex">结束日期</div>
							</div>
							<div class="columns-view adaptive-show-flex">
								<div class="column-view column-flex"></div>
							</div>
						</div>
						<div class="table-data"></div>
						<div class="table-footer"></div>
					</div>
				</div>
				<p><hr><a data-href="/market/">%%default_return_link%%</a></p>
			</div>
		</div>
		<div class="page page-create-paid-subscribe" data-title="创建或修改订阅">
			<div class="card">
				<h3><span class="create-edit-paid-subscribe-caption">创建或修改</span> 订阅</h3>
				<p>
					协议创建者（提供者）：<span class="current_user bold"></span>。
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">描述（最多 1000 个字符）：</span>
						<input type="text" name="create-paid-subscribe-descr" class="simple-rounded wide" maxlength="1000" placeholder="">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">协议条款和条件链接：</span>
						<input type="text" name="create-paid-subscribe-url" class="simple-rounded wide" maxlength="1000" placeholder="https://">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">可用订阅级别数量：</span>
						<input type="text" name="create-paid-subscribe-levels" class="simple-rounded" placeholder="">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">每级价格：</span>
						<input type="text" name="create-paid-subscribe-amount" class="simple-rounded" placeholder="0.00 viz">
					</label>
				</p>
				<p>
					<label class="input-descr">
						<span class="input-caption">支付后的订阅周期（天数）：</span>
						<input type="text" name="create-paid-subscribe-period" class="simple-rounded" placeholder="0">
					</label>
				</p>
				<p><label class="check color-red">我承诺遵守协议条款<input type="checkbox" name="create-paid-subscribe-agreement"><span class="mark"></span></label></p>
				<!--<p><label class="radio color-red">Stop making agreements<input type="radio" name="create-paid-subscribe-agreement" value="false"><span class="mark"></span></label></p>-->
				<label class="check color-red fee-checkbox">创建订阅时，您的钱包将被收取 <span class="median-props" rel="create_paid_subscription_fee">&hellip; viz</span> 的费用。<input type="checkbox" name="create-paid-subscribe-fee"><span class="mark"></span></label>
				<p class="red create-paid-subscribe-error"></p>
				<p class="green create-paid-subscribe-success"></p>
				<p>
					<input class="create-paid-subscribe-action red-button captions" type="button" value="确认">
					<span class="submit-button-ring" rel="create"></span>
					<span class="icon icon-margin hidden icon-color-red icon-check" rel="create"></span>
				</p>
				<p>
					<input class="cancel-paid-subscribe-action red-button captions" type="button" value="停止订阅">
					<span class="submit-button-ring" rel="cancel"></span>
					<span class="icon icon-margin hidden icon-color-red icon-check" rel="cancel"></span>
				</p>
				<div class="addon captions">
					<h3>提示</h3>
					<p>一个账户只能创建一个订阅。您可以更改订阅协议的条款并终止它。违反协议条款将影响您的声誉。所有协议及其更改都记录在区块链上并且可以验证。<br>
					一旦订阅停止，已签订的协议将在到期前保持有效，并且不会签订新协议。</p>
				</div>

				<p><hr><a data-href="/market/">%%default_return_link%%</a></p>
			</div>
		</div>`,

	/* Node addon */
	node_request:'正在向节点发送请求&hellip;',
	node_not_respond:'节点无响应',
	node_wrong_response:'来自节点的响应格式不正确',
	node_protocol_error:'节点地址必须包含协议 (http/https/ws/wss)',
	node_empty_error:'节点地址不能为空',

	/* Index */
	index_account_caption:'',//账户
	index_social_capital_caption:'资本 (viz)',
	index_balance_caption:'余额 (viz)',
	index_energy_caption:'能量',
	index_info_caption:'信息',
	index_add_account_button:'添加账户',
	index_new_account_button:'新账户',
	index_info_acc_on_sale:'账户在售',
	index_info_subacc_on_sale:'子账户在售',
	index_info_withdraw:'正在提取',
	index_info_adaptive_caption:'信息：',
	index_selected_account:'已选账户',
	index_login_account_caption:'切换到账户 {account}',
	index_logout_account_caption:'注销账户 {account}',
	header_lock_wallet:'锁定钱包',
	header_add_account:'添加账户',
	header_switch_account:'切换账户',
	header_logout:'退出',
	index_social_capital_adaptive_caption:'资本 (viz):',
	index_balance_adaptive_caption:'余额 (viz):',
	index_frozen_markets_title:'预言机保险抵押',
	index_frozen_pool_title:'锁定在惰性流动性池中',
	index_frozen_liquidity_title:'锁定为市场流动性',
	index_frozen_bets_title:'锁定在未结算投注中',
	index_frozen_leverage_title:'锁定为杠杆保证金',
	index_energy_adaptive_caption:'能量:',
	index_selected_node:'已选节点',
	index_remove_node:'移除',
	index_add_node_caption:'添加节点：',
	index_add_node_button:'确认',

	/* Manage Profile */
	save_profile_success:'资料保存成功',
	ns_bad_ip:'无效的 IPv4 地址：',
	ns_bad_ssl:'SSL 哈希必须为 64 位十六进制字符 (SHA-256)。',
	ns_bad_ttl:'TTL 必须为正整数（秒）。',
	ns_empty:'请至少添加一条 A 记录或 SSL 哈希。',
	ns_saved:'NS 记录已保存到区块链。',
	ns_removed:'NS 记录已删除。',
	ns_remove_confirm:'从您的账户元数据中删除所有 NS 记录？',
	agents_unsupported:'此节点尚不支持代理访问（HF15）。',
	agents_bad_name:'代理名称：仅限 a-z、0-9、_ 和 -。',
	agents_bad_key:'公钥无效。',
	agents_no_scope:'请至少勾选一个操作或添加一个 addon。',
	agents_bad_addons:'Addons：最多 10 个，每个少于 64 个字符，不能为空。',
	agents_bad_date:'请选择未来的日期。',
	agents_saved:'代理已保存。',
	agents_revoked:'代理已撤销。',
	agents_revoke:'撤销',
	agents_revoke_confirm:'撤销代理 {name}？',
	agents_empty:'暂无代理。',
	agents_expired:'已过期',
	agents_perpetual:'永久',
	agents_new_key:'代理私钥（仅显示一次，请立即保存——钱包不会保存它）：',
	agents_lib_old:'钱包库尚不认识此操作；更新后即可使用。',
	agents_copy_key:'复制私钥',
	agents_key_copied:'已复制密钥。',
	agents_key_copy_manual:'您可以手动复制选中的密钥。',

	/* Access */
	access_remove_caption:'移除',
	access_weight_caption:'权重 {weight}',
	access_need_regular_weight:'普通访问类型的总权重不足',
	access_need_active_weight:'活跃访问类型的总权重不足',
	access_need_master_weight:'主访问类型的总权重不足',
	access_saved_successfully:'访问方案保存成功',
	access_save_keys:'，请务必复制新密钥',
	access_error:'请求错误，请检查主密钥并稍后重试',
	access_invalid_master_weight_threshold:'主访问类型的必需权重无效',
	access_invalid_active_weight_threshold:'活跃访问类型的必需权重无效',
	access_invalid_regular_weight_threshold:'普通访问类型的必需权重无效',
	access_reset_success:'密钥已成功重置，请务必保存它们',
	access_loaded:'账户访问方案已成功更新',

	/* Validators */
	validator_vote_caption:'投票给验证人 {validator}',
	validator_unvote_caption:'撤销对验证人 {validator} 的投票',
	validator_props_caption:'参数',
	validator_url_caption:'链接',
	validator_votes_weight_caption:'投票权重',
	validator_user_vote_weight_caption:'您的投票权重',
	validator_node_version_caption:'节点版本：',
	validator_hardfork_vote_caption:'对新硬分叉的投票：',
	validator_hardfork_vote_starting_caption:' 截至 {date}',
	validator_penalty_caption:'跳过区块的惩罚：',
	validator_show_inactive_link:'显示已停用的验证人',
	validator_set_props_button:'设置参数',
	validator_pm_props_toggle:'预测市场参数 (HF14) — 显示/隐藏',
	validator_set_props_success:'参数设置成功',
	validator_set_props_error:'错误：请检查修改的字段',
	validator_set_props_bad_value:'请检查字段的值：',
	validator_save_signing_key:'，请保存签名私钥：',
	validator_was_disabled:'，验证人已停用',
	validator_sharing_rate_caption:'奖励分享：',
	validator_reward_sharing_success:'分享率设置成功',
	validator_reward_sharing_error:'错误：设置分享率失败',

	/* Delegations */
	social_capital_own_adaptive_caption:'自有：',
	social_capital_delegated_adaptive_caption:'已委托：',
	social_capital_received_adaptive_caption:'已接收：',
	social_capital_effective_adaptive_caption:'有效：',
	delegations_account_adaptive_caption:'账户：',
	delegations_social_capital_adaptive_caption:'资本：',
	delegations_revocation_button:'撤销',
	delegations_revocation_info:'可在 {date} 后撤销',
	delegations_awaiting_return:'等待返还',
	delegation_success:'委托成功完成',

	/* Fund */
	fund_request_vote_list_from:' 来自 ',
	fund_request_vote_list_shares_amount:' 有效资本：',
	fund_request_votes_count:'总票数：',
	fund_request_tally_template:'<br>投票参与率：{participation}%（法定门槛 {threshold}%）<br>距法定门槛还差：{missing} SHARES<br>预计拨款：{payout} VIZ',
	fund_request_tally_unavailable:'当前节点无法计算法定门槛和预计拨款。',
	fund_request_title_caption:'请求 #<span class="request-id">{id}</span>',
	fund_request_start_time_caption:'创建于：',
	fund_request_cancel_caption:'取消请求',
	fund_request_descr_caption:'名称：',
	fund_request_url_caption:'链接：',
	fund_request_creator_caption:'创建者：',
	fund_request_worker_caption:'工作者：',
	fund_request_min_amount_caption:'请求执行的最低金额：',
	fund_request_max_amount_caption:'请求金额：',
	fund_request_conclusion_time_caption:'审查时长：',
	fund_request_end_time_caption:'完成时间：',
	fund_request_conclusion_payout_amount_caption:'批准金额：',
	fund_request_status_caption:'状态：',
	fund_request_payout_amount_caption:'已支付：',
	fund_request_remain_payout_amount_caption:'待支付：',
	fund_request_last_payout_time_caption:'最后支付时间：',
	fund_request_vote_weight_caption:'请求满足请求金额的百分比：',
	fund_request_vote_button:'投票',
	fund_request_votes_caption:'请求投票',

	fund_show_other_requests:'显示其他请求 &rarr;',
	fund_none_requests:'在过去 7 天内未找到符合这些条件的请求。',
	fund_none_new_requests:'目前没有向 DAO 基金提交的新请求。',
	fund_cancel_request_confirmation:'您确定要取消请求吗？',
	fund_request_canceled_successfully:'您已取消该请求。',

	fund_request_vote:'您已成功对该请求投票',
	fund_request_url_needed:'请求链接不能为空',
	fund_request_url_limit:'请求的链接和描述不应超过 256 个字符',
	fund_request_worker_check:'检查工作者账户',
	fund_request_min_amount_check:'检查最低金额',
	fund_request_max_amount_check:'检查最高金额',
	fund_request_min_lt_max_needed:'最低金额不能超过最高金额',
	fund_request_duration_check:'检查请求周期',
	fund_request_success:'请求已提交',

	/* Accounts, Subaccounts on sale */
	ba_response_error:'未找到此账户，请稍后重试',
	ba_account_not_found:'未找到此账户',
	ba_account_not_on_sale:'此账户未挂牌出售',
	bsa_response_error:'未找到卖方账户，请稍后重试',
	bsa_account_not_found:'未找到此卖方账户',
	bsa_accounts_not_on_sale:'此子账户不可购买',

	/* Validator params */
	account_not_validator:'该账户未声明为验证人',
	validator_keys_dont_match:'私钥和公钥不匹配',
	validator_url_is_needed:'请填写验证人声明链接字段',
	validator_props_captions:{
		account_creation_fee:'创建账户时的收费',
		create_account_delegation_ratio:'创建账户时的委托系数',
		create_account_delegation_time:'账户创建时的委托期限（秒）',
		bandwidth_reserve_percent:'分配给储备带宽的网络份额',
		bandwidth_reserve_below:'储备带宽适用于网络份额低于阈值的账户',
		committee_request_approve_min_percent:'DAO 基金中对请求做出决策所需的总社会资本最低份额',
		min_delegation:'委托时的最小代币数量',
		vote_accounting_min_rshares:'奖励时考虑的最小投票权重（奖励份额）',
		maximum_block_size:'网络中的最大区块大小（字节）',
		inflation_validator_percent:'分配给验证人的增发份额',
		inflation_ratio_committee_vs_reward_fund:'分配给 DAO 基金的剩余增发份额（其余部分分配给奖励基金）',
		inflation_recalc_period:'增发模型重新计算之间的区块数',
		data_operations_cost_additional_bandwidth:'交易中每个数据操作的额外带宽附加费',
		validator_miss_penalty_percent:'验证人错过区块的惩罚（占总投票权重的百分比）',
		validator_miss_penalty_duration:'验证人因跳过区块而受罚的持续时间（秒）',
		create_invite_min_balance:'最小支票金额',
		committee_create_request_fee:'向 DAO 基金创建请求的费用',
		create_paid_subscription_fee:'创建付费订阅的费用',
		account_on_sale_fee:'将账户挂牌出售的费用',
		subaccount_on_sale_fee:'将子账户挂牌出售的费用',
		validator_declaration_fee:'声明账户为验证人的费用',
		withdraw_intervals:'资本提取的周期（天数）',
		distribution_epoch_length:'奖励分配周期长度（以区块计）',
		/* 预测市场 (HF14) */
		pm_oracle_registration_fee:'注册预言机的费用',
		pm_min_oracle_insurance:'预言机最低保险押金',
		pm_market_creation_fee:'创建预测市场的费用',
		pm_min_liquidity:'市场最低初始流动性',
		pm_max_outcomes:'每个市场的最大结果数',
		pm_max_market_duration:'市场最长持续时间（秒）',
		pm_max_oracle_fee_percent:'预言机最高费用（百分比）',
		pm_oracle_accept_window_sec:'预言机接受市场的时间窗口（秒）',
		pm_listing_min_coverage_percent:'市场上架的最低覆盖率（百分比）',
		pm_betting_min_coverage_percent:'保持下注开放的最低覆盖率（百分比）',
		pm_default_time_penalty_percent:'默认时间惩罚（百分比）',
		pm_max_time_penalty:'最大时间惩罚（原始单位）',
		pm_dispute_fee:'发起争议的费用',
		pm_dispute_grace_sec:'结算前的争议宽限期（秒）',
		pm_oracle_dispute_response_sec:'争议中预言机的响应窗口（秒）',
		pm_dispute_auto_close_sec:'争议自动关闭超时（秒）',
		pm_dispute_vote_period_sec:'争议投票期（秒）',
		pm_dispute_approve_min_percent:'批准争议的最低份额（百分比）',
		pm_oracle_penalty_percent:'预言机败诉的惩罚（百分比）',
		pm_no_contest_penalty_percent:'无争议/作废市场的惩罚（百分比）',
		pm_dispute_reward_multiplier:'争议奖励倍数（基点）',
		pm_batch_epoch_blocks:'批处理周期长度（区块）',
		pm_reveal_window_blocks:'commit-reveal 揭示窗口（区块）',
		pm_commit_no_reveal_penalty_percent:'承诺但未揭示的惩罚（百分比）',
		pm_min_batch_bet:'最低批量下注金额',
		pm_min_bet:'最低下注金额（VIZ）',
		pm_commit_reveal_enabled:'启用 commit-reveal 下注（true/false）',
		pm_processing_cap_per_block:'每个区块处理的最大 PM 操作数',
		pm_settle_rows_per_block:'每块结算行数',
		committee_votes_per_request:'每个请求的最大委员会投票数',
		committee_vote_min_vesting:'委员会投票的最低有效 vesting（VIZ）',
		pm_dispute_votes_per_market:'每个市场的最大争议投票数',
		pm_dispute_vote_min_vesting:'争议投票的最低有效 vesting（VIZ）',
		pm_lazy_pool_enabled:'启用惰性流动性池（true/false）',
		pm_lazy_alloc_percent:'每个市场的惰性池分配（百分比）',
		pm_lazy_max_total_alloc_percent:'最大惰性分配总额（百分比）',
		pm_lazy_lock_sec:'惰性分配锁定期（秒）',
		pm_lazy_recall_step_percent:'惰性回收步长（百分比）',
		pm_lazy_emergency_penalty_percent:'紧急惰性回收惩罚（百分比）',
		pm_lazy_min_liquidity_fee_percent:'惰性池补贴的最低市场流动性费用（百分比）',
		pm_leverage_enabled:'启用杠杆交易（true/false）',
		pm_leverage_fund_percent:'可用于杠杆贷款的自由余额份额（整数百分比）',
		pm_leverage_max_per_position_bp:'每个仓位的最大杠杆敞口（百分比）',
		pm_leverage_pool_profit_percent:'杠杆池利润份额（整数百分比）',
		pm_leverage_safety_margin_percent:'杠杆开仓安全边际（整数百分比）',
		pm_leverage_max_slippage_percent:'最大杠杆滑点（整数百分比）',
		pm_leverage_min_market_liquidity:'允许杠杆的最低市场流动性',
		pm_leverage_max_position_ratio_percent:'最大杠杆仓位比率（整数百分比）',
		pm_leverage_expiration_buffer_sec:'杠杆到期缓冲（秒）',
		pm_leverage_m_factor_percent:'杠杆保证金系数 M（整数百分比）',
		pm_leverage_funding_rate_ppm_per_day:'杠杆资金费率（每日 ppm，1000000 = 100%）',
		pm_conversion_profit_cost_percent:'仓位转换利润成本（整数百分比）',
		pm_closed_market_retention_sec:'已关闭市场数据保留（秒）',
	},

	/* Validator props order on manage page*/
	validator_props_order:[
		'maximum_block_size',
		'account_creation_fee',
		'create_account_delegation_ratio',
		'create_account_delegation_time',
		'min_delegation',
		'create_invite_min_balance',
		'bandwidth_reserve_percent',
		'bandwidth_reserve_below',
		'vote_accounting_min_rshares',
		'withdraw_intervals',
		'committee_request_approve_min_percent',
		'inflation_validator_percent',
		'inflation_ratio_committee_vs_reward_fund',
		'inflation_recalc_period',
		'data_operations_cost_additional_bandwidth',
		'validator_miss_penalty_percent',
		'validator_miss_penalty_duration',
		'committee_create_request_fee',
		'create_paid_subscription_fee',
		'account_on_sale_fee',
		'subaccount_on_sale_fee',
		'validator_declaration_fee',
		'distribution_epoch_length',
		//deprecated:
		'min_curation_percent',
		'max_curation_percent',
		'flag_energy_additional_cost',
	],

	/* Committee requests status*/
	request_status_arr:{
		'0':'审查中',
		'1':'创建者取消',
		'2':'票数不足',
		'3':'未达到请求的最低金额',
		'4':'仍在支付中',
		'5':'已全额支付',
	},

	/* Invites */
	invites_code_not_found:'未找到代码',
	invites_check_code_not_found:'未找到验证码',
	invites_invalid_code:'代码不正确',
	invites_code_already_claimed:'金额为 {amount} 的支票已被 {receiver} 兑换',
	invites_claim_success:'支票已由账户 {account} 成功兑换',
	invites_claim_code_not_private:'请输入兑换码，而不是验证码',
	invites_claim_code_incorrect:'兑换码无效',

	/* Login checks */
	login_empty_account:'请输入您的账户',
	check_login_already_exist:'该登录名已被占用，请尝试另一个',
	check_login_starting_error:'登录名必须以英文字母开头',
	check_login_ending_error:'登录名必须以英文字母或数字结尾',
	check_login_subaccount_error:'子账户必须与账户 {account} 相关联',

	/* History table */
	history_adaptive_data:'日期：',
	history_adaptive_item:'条目：',
	history_award:'奖励 <a class="view-account" href="https://info.viz.world/accounts/{receiver}/" target="_blank">{receiver}</a> <span class="view-percent">{energy}%</span> 能量',
	history_award_memo:'，附言 ',
	history_receive_award:'收到来自 <a class="view-account" href="https://info.viz.world/accounts/{initiator}/" target="_blank">{initiator}</a> 的奖励 <span class="view-tokens">{shares}</span>',
	history_create_invite:'创建了金额为 <span class="view-tokens">{tokens}</span> 的支票，验证码为 <span class="view-key">{key}</span>',
	history_claim_invite_balance:'兑换了验证码为 <span class="view-key">{key}</span> 的支票',
	history_use_invite_balance:'兑换了验证码为 <span class="view-key">{key}</span> 的支票',
	history_transfer_from:'向 <a class="view-account" href="https://info.viz.world/accounts/{to}/" target="_blank">{to}</a> 转账 <span class="view-tokens">{tokens}</span>',
	history_transfer_to:'收到来自 <a class="view-account" href="https://info.viz.world/accounts/{from}/" target="_blank">{from}</a> 的转账 <span class="view-tokens">{tokens}</span>',
	history_transfer_memo:'，附言 ',
	history_transfer_to_vesting_from:'将 <span class="view-tokens">{tokens}</span> 存入社会资本 <a class="view-account" href="https://info.viz.world/accounts/{to}/" target="_blank">{to}</a>',
	history_transfer_to_vesting_to:'从 <a class="view-account" href="https://info.viz.world/accounts/{from}/" target="_blank">{from}</a> 收到 <span class="view-tokens">{tokens}</span> 存入社会资本',
	history_withdraw_vesting_stop:'停止提取社会资本',
	history_withdraw_vesting:'激活提取社会资本，金额为 <span class="view-tokens">{shares}</span>',
	history_fill_vesting_withdraw:'通过提取社会资本收到 <span class="view-tokens">{tokens}</span>',
	history_fill_vesting_withdraw_from:'向账户 <a class="view-account" href="https://info.viz.world/accounts/{to}/" target="_blank">{to}</a> 发送了来自社会资本提取的 <span class="view-tokens">{tokens}</span>',
	history_fill_vesting_withdraw_to:'收到来自账户 <a class="view-account" href="https://info.viz.world/accounts/{from}/" target="_blank">{from}</a> 的社会资本提取款项 <span class="view-tokens">{tokens}</span>',

	login_active_wif_invalid:'活跃私钥无效',
	login_memo_wif_invalid:'备注私钥无效',
	login_account_not_found:'未找到该登录名的账户',
	login_key_weight_not_enough:'活跃密钥的权重不足以让此账户处理交易',
	agent_session_perpetual:'永久',
	agent_session_days_left:'剩余 {days} 天',
	agent_session_expired:'代理访问已过期',
	agent_session_revoked:'代理访问已被撤销',
	agent_session_info:'代理 {name}：{ops} &middot; {expiration}',
	agent_sessions_caption:'代理会话',
	agent_page_hidden:'代理密钥不可用：导出密钥以及更改密钥或权限需要账户自己的密钥。',
	agent_page_denied:'此代理无权执行（需要：{ops}）。',
	agent_op_denied:'此代理无权签名：{ops}',
	agent_login_expired:'此代理密钥已过期。',
	agent_login_no_ops:'此代理没有允许的操作。',
	login_memo_wif_incorrect:'备注私钥与账户不匹配',
	login_master_wif_invalid:'主私钥无效',
	login_master_wif_incorrect:'主私钥与账户不匹配',
	login_regular_wif_invalid:'常规私钥无效',
	login_regular_wif_incorrect:'常规私钥与账户不匹配',

	plural_days_1:' 天',
	plural_days_2:' 天',
	plural_days_5:' 天',

	/* Paid Subscriptions*/
	ps_sub_count_caption:'订阅者：',
	ps_sub_amount_caption:'支付总额：',
	ps_agreement_link:'协议',
	ps_view_link:'前往',
	ps_icon_signed_caption:'已订阅',
	ps_adaptive_provider:'提供者：',
	ps_adaptive_period:'周期：',
	ps_adaptive_levels:'级别：',
	ps_adaptive_amount:'价格：',
	ps_adaptive_descr:'描述',
	ps_provider_adaptive_caption:'提供者：',
	ps_level_adaptive_caption:'级别：',
	ps_amount_adaptive_caption:'金额：',
	ps_period_adaptive_caption:'周期：',
	ps_end_date_adaptive_caption:'到期日期：',
	ps_next_date_adaptive_caption:'续订日期：',
	ps_agreement_status_caption:'协议状态',
	ps_agreement_status_ended:'已结束',
	ps_agreement_status_active:'活跃',
	ps_agreement_closed_changed_conditions:'由于提供者更改协议条款，协议已终止。',
	ps_agreement_active_changed_conditions:'协议条款将在续订时更改',
	ps_agreement_active_changed_conditions_good:'，且不增加支付金额。',
	ps_agreement_active_changed_conditions_bad:'，且增加支付金额，这将导致 <span class="red">协议在到期时自动终止</span>。需要续订当前协议。',
	ps_end_date_caption:'协议到期日期',
	ps_auto_renewal_active:'自动续订已启用',
	ps_next_date_caption:'续订日期',
	ps_next_end_date_caption:'协议到期日期',
	ps_agreement_closed:'提供者已停止签署新协议。',
	ps_agreement_descr_caption:'描述',
	ps_agreement_url_caption:'协议',
	ps_agreement_amount_caption:'每级价格',
	ps_agreement_levels_caption:'级别数量',
	ps_agreement_period_caption:'协议周期',
	ps_agreement_form_level_caption:'协议级别',
	ps_agreement_form_sum_amount_caption:'总成本',
	ps_agreement_form_auto_renewal_caption:'自动续订<span class="adaptive-hide">&nbsp;协议</span>',
	ps_agreement_sign_caption:'签署协议条款',
	ps_agreement_sign_off_caption:'结束协议',
	ps_agreement_button_caption:'确认',
	ps_need_sign_agreement:'您未选择要确认的操作',
	ps_sign_off_error:'您无法手动完成协议。请取消自动续订并等待当前协议到期。',
	ps_empty_agreement:'您未提供协议条款链接',
	ps_levels_must_be_positive_number:'级别数量必须为正数',
	ps_sum_amount_error:'请检查价格',
	ps_period_must_be_positive_number:'协议周期必须为正数',
	ps_agreement_sign_success:'操作成功完成。订阅将在几分钟后出现在可用列表中。',
	ps_agreement_sign_off_success:'操作成功完成。订阅已停止。',

	memo_title:'备注密钥',
	memo_save_key:'保存密钥',
	memo_update_key:'设置并保存密钥',
	memo_key_saved:'密钥保存成功',
	signreq_title:'登录请求',
	signreq_bad_request:'登录请求链接无效。',
	signreq_no_regular_key:'请输入有效的regular私钥。',
	signreq_wrong_key:'该密钥不在此账户的regular权限中。',
	signreq_sign_error:'签名失败。',
	signreq_redirecting:'已签名，正在跳转到网站…',
	memo_key_updated:'密钥设置成功，请务必保存',

	profile_empty_about:'无账户描述',
	profile_nickname:'昵称',
	profile_about:'关于',
	profile_location:'位置',
	profile_site:'网站',
	profile_mail:'电子邮箱',
	profile_interests:'兴趣：',
	profile_services:'服务：',

	services_facebook:'Facebook',
	services_instagram:'Instagram',
	services_twitter:'Twitter',
	services_vk:'VK',
	services_telegram:'Telegram',
	services_skype:'Skype',
	services_viber:'Viber',
	services_whatsapp:'WhatsApp',

	account_title:'账户',
	login_title:'添加账户',
	create_subaccount_error:'创建子账户时出错',
	deposit_too_much_attempts:'您在5分钟内尝试次数超过5次，请稍等片刻再试',
	deposit_claimed_code:'该代码已被激活',
	deposit_incorrect_code:'未找到代码',
	deposit_broadcast_error:'服务器问题，请稍后再试',
	deposit_success:'您已成功激活代码，资金应在1分钟内到账',
	buy_account_error:'购买账户时出错',
	buy_account_on_recovery:'该账户正在恢复中，无法购买',
	buy_account_subaccount_is_busy:'该子账户已被占用',
	sell_subaccount_success:'子账户销售条件已成功更改',
	set_account_price_success:'账户销售条件已成功更改',
	create_account_error:'创建账户时出错',
	pow_login_invalid:'账户名：3–16 个字符，a–z 0–9 或连字符',
	pow_login_taken:'该账户名已被占用',
	pow_too_many:'此 IP 尝试次数过多——请稍后再试',
	transfer_error:'转账错误',
	transfer_success:'转账成功完成',
	transfer_amount_success:'{amount} 转账成功',
	invite_amount_success:'金额为 {amount} 的支票创建成功',
	invite_info_success:'金额为 {amount} 的支票，兑换码：{private_key}',
	transfer_memo_not_match_template:'附言与模板格式不匹配',
	transfer_memo_not_valid_ton:'请在附言中填写有效的 TON 钱包地址（校验和不匹配）。wVIZ 将通过 TON 网络发送到该地址，请仔细核对。',
	preset_view_multisig_title:'多签',
	ms_create_button:'新建提案',
	ms_list_title:'提案（你的以及等待你签名的）',
	ms_create_title:'新建提案',
	ms_f_title:'标题（同一作者内唯一）',
	ms_f_memo:'备注（可选）',
	ms_f_expiration:'过期时间',
	ms_f_optype:'提案操作',
	ms_op_transfer:'转账',
	ms_op_account_update:'更新账户权限（多签）',
	ms_op_account_metadata:'更新账户元数据（JSON）',
	ms_op_custom:'自定义（任意链上操作）',
	ms_am_account:'要更新的账户',
	ms_am_json:'JSON 元数据',
	ms_am_hint:'替换账户的公开 json_metadata。留空则清除。不影响密钥和 memo。',
	ms_c_id:'自定义 ID（协议名）',
	ms_c_json:'JSON 数据',
	ms_c_active:'所需 active 签名（账户，逗号分隔）',
	ms_c_regular:'所需 regular 签名（账户，逗号分隔）',
	ms_c_hint:'自定义操作携带由指定权限签名的任意 JSON 数据。至少需要一个 active 或 regular 签名。',
	ms_bad_json:'数据不是有效的 JSON。',
	ms_custom_need_auth:'请至少指定一个 active 或 regular 签名。',
	ms_op_delegate:'委托权益（vesting）',
	ms_op_award:'奖励（award，用能量）',
	ms_op_validator_vote:'验证人投票',
	ms_op_validator_proxy:'验证人投票代理',
	ms_op_reward_sharing:'验证人奖励分成',
	ms_op_committee_create:'委员会：创建申请',
	ms_op_committee_vote:'委员会：对申请投票',
	ms_op_pool_deposit:'流动性池：存入',
	ms_op_pool_withdraw:'流动性池：提取',
	ms_actor:'发起账户（多签）',
	ms_dg_delegatee:'委托给',
	ms_dg_shares:'权益（SHARES，0 = 取消委托）',
	ms_aw_receiver:'接收者',
	ms_aw_energy:'能量，%',
	ms_vv_validator:'验证人',
	ms_vv_approve:'投票',
	ms_vv_yes:'支持',
	ms_vv_no:'取消投票',
	ms_vp_proxy:'代理账户（留空 = 清除）',
	ms_rs_rate:'奖励分成，%',
	ms_cc_url:'URL（说明）',
	ms_cc_worker:'执行者（收款账户）',
	ms_cc_min:'最小金额，VIZ',
	ms_cc_max:'最大金额，VIZ',
	ms_cc_duration:'期限，天（5–30）',
	ms_cv_reqid:'申请 ID',
	ms_cv_percent:'投票，%（−100…100）',
	ms_pd_amount:'金额，VIZ',
	ms_pw_shares:'权益份额（0 = 全部）',
	ms_pw_emergency:'提取类型',
	ms_pw_planned:'计划提取',
	ms_pw_emg:'紧急（对奖励收取罚金）',
	ms_pw_all:'全部',
	ms_op_validator_update:'验证人：公告 / 更新',
	ms_op_account_create:'创建账户',
	ms_op_account_price:'挂售账户',
	ms_op_subaccount_price:'挂售子账户',
	ms_vu_url:'验证人 URL',
	ms_vu_key:'出块签名密钥（留空 = 停用）',
	ms_ac_name:'新账户名',
	ms_ac_key:'公钥（master/active/regular/memo）',
	ms_ac_fee:'手续费，VIZ',
	ms_ac_delegation:'委托，SHARES（可选）',
	ms_sap_seller:'卖家（收款账户）',
	ms_sap_price:'价格，VIZ',
	ms_onsale:'状态',
	ms_onsale_yes:'挂售中',
	ms_onsale_no:'取消挂售',
	ms_sale_master_hint:'需要 master 权限批准 — 用以 master 密钥登录的账户签名（或粘贴 master WIF）。',
	ms_bad_pubkey:'公钥无效。',
	ms_t_from:'来源（多签账户）',
	ms_t_to:'收款方',
	ms_t_amount:'金额，VIZ',
	ms_t_memo:'备注（可选）',
	ms_au_account:'要更新的账户',
	ms_au_hint:'设置 active 权限（管理账户的密钥/账户及阈值）。先加载当前值，编辑后再提案。',
	ms_au_threshold:'权重阈值',
	ms_au_auths:'权限（账户名或 VIZ 公钥 + 权重）',
	ms_au_add_auth:'+ 添加',
	ms_au_load:'加载当前',
	ms_create_submit:'创建提案',
	ms_none:'暂无提案。',
	ms_author:'作者',
	ms_expires:'过期',
	ms_expired:'已过期',
	ms_open:'打开',
	ms_ops:'操作',
	ms_approvals:'签名',
	ms_needed:'仍需',
	ms_key_approvals:'密钥签名',
	ms_approve_account:'用我的账户签名',
	ms_approve_key_title:'用单独的私钥签名',
	ms_key_wif_ph:'私钥（WIF）',
	ms_approve_key_btn:'用此密钥签名',
	ms_revoke:'撤销我的签名',
	ms_delete:'删除 / 否决',
	ms_delete_confirm:'删除此提案？此操作不可撤销。',
	ms_create_fill:'请填写所有必填项。',
	ms_create_ok:'提案已创建。',
	ms_sign_ok:'签名已广播。',
	ms_revoke_ok:'签名已撤销。',
	ms_delete_ok:'提案已删除。',
	ms_bad_wif:'私钥无效。',
	ms_err:'错误',
	withdraw_success:'确认提取资本',
	stop_withdraw_error:'停止操作出错',
	setted_validator_proxy:'投票权已代理给账户 {account}',

	/* Market menu */
	create_paid_subscribe_caption:'创建',
	edit_paid_subscribe_caption:'编辑',

	/* Default captions */
	default_index:'首页',
	default_out_of:' 共 ',
	default_until:' 直到 ',
	award_info_success:'奖励 {account} 成功完成，消耗了 {energy}% 能量',
	fixed_award_info_success:'成功向 {account} 发放固定奖励 {amount} VIZ',
	default_check_amount:'请检查金额',
	default_operation_error:'操作确认错误',
	default_recipient_error:'请检查接收者账户',
	default_no_items:'未找到条目。',
	default_no_items_try_other_page:' 尝试转到其他页面',
	default_no_items_try_other_search:' 或指定其他搜索选项',
	default_no_items_try_other_end:'。',
	default_incorrect_response:'请求错误，请稍后重试',
	default_account_not_found_or_incorrect_response:'未找到账户或请求错误',
	default_loading:'加载中&hellip;',
	default_nothing_found:'未找到结果。',
	default_loading_more:'加载更多 &#10140;',
	default_node_not_respond:'错误！公共节点无响应，请稍后刷新页面重试。',
	default_node_error:'无法从公共节点接收数据，请稍后重试。',
	local_node_error:'本机节点无响应。vizd 是否已启动并监听该地址？',
	default_prev_page:'&larr; 上一页',
	default_next_page:'下一页 &rarr;',
	default_list_items_counter:'显示',
	default_select_action:'选择操作',
	default_invalid_master_key:'主密钥无效',
	default_date_utc:' UTC',
	default_return_link:'&larr; 返回',
	default_error:'错误：{text}',
	default_insufficient_funds:'资金不足',
	default_not_enough_energy:'能量不足',
	default_fee_confirmation:'确认接受收取的费用',
	default_successful_operation:'操作已成功完成。',
	default_incorrect_private_key_try_again:'私钥错误，请重试',
	default_type_memo_key:'输入私备注密钥以加密',
	default_memo_encode_error:'加密附言失败，请稍后再试...',
	default_api_error:'API 服务无响应',

	node_down_notice:'当前节点无响应。请切换到备用节点：',
	node_down_switch_btn:'切换到 {node}',
	deeplink_account_switched:'注意！当前账户已切换为 @{account}，因为您点击的 dapp 链接请求了该账户。',
	deeplink_account_missing:'dapp 请求了账户 @{account}，但当前会话中没有该账户。',
	deeplink_account_add_btn:'添加账户',

	enter_memo_link:'<a data-href="/memo/?back={link}">输入私备注密钥</a> 进行解密',
	error_update_memo_link:'备注私钥无效，请重试或 <a data-href="/memo/?back={link}">更新密钥</a>',
};
