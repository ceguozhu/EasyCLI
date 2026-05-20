(function () {
    const exactMap = {
        'EasyCLI': 'EasyCLI',
        'EasyCLI Control Panel': 'EasyCLI 控制面板',
        'Local': '本地模式',
        'Remote': '远程模式',
        'Run CLIProxyAPI server on your local machine.': '在本机运行 CLIProxyAPI 服务。',
        'Remote controller for a remote CLIProxyAPI server.': '连接并管理远程 CLIProxyAPI 服务。',
        'Remote URL:': '远程地址：',
        'Password:': '密码：',
        'Enter password': '请输入密码',
        'Proxy Server (Optional):': '代理服务器（可选）：',
        'Support HTTP, HTTPS, and SOCKS5 proxy servers': '支持 HTTP、HTTPS 和 SOCKS5 代理服务器',
        'Connect': '连接',
        'Downloading CLIProxyAPI...': '正在下载 CLIProxyAPI...',
        'New Version Found': '发现新版本',
        'A new version is available. Do you want to update to the latest version?': '发现新版本，是否更新到最新版？',
        'Update Later': '稍后更新',
        'Update Now': '立即更新',
        'Set Remote Management Password': '设置远程管理密码',
        'For security reasons, please set a password for the remote management feature.': '出于安全考虑，请为远程管理功能设置一个密码。',
        'Confirm Password:': '确认密码：',
        'Please enter password': '请输入密码',
        'Please enter password again': '请再次输入密码',
        'Cancel': '取消',
        'Save': '保存',
        'Basic Setting': '基础设置',
        'Access Token': '访问令牌',
        'Authentication Files': '认证文件',
        'Third Party API Keys': '第三方 API 密钥',
        'OpenAI Compatibility': 'OpenAI 兼容提供商',
        'Port': '端口',
        'Server port number (default: 8080)': '服务端口号（默认：8080）',
        'Allow Remote Management': '允许远程管理',
        'Allow remote management access from other hosts': '允许其他主机远程管理当前服务',
        'Start at Login': '开机自动启动',
        'Launch EasyCLI automatically when you log in': '登录系统后自动启动 EasyCLI',
        'Remote Management Secret Key': '远程管理密钥',
        'Secret key for remote management authentication': '用于远程管理接口鉴权的密钥',
        'Enter secret key': '请输入管理密钥',
        'Debug Mode': '调试模式',
        'Enable debug logging for troubleshooting': '启用调试日志，便于排查问题',
        'Proxy URL': '代理地址',
        'Configure proxy server URL (e.g., socks5://user:pass@127.0.0.1:1080/)': '配置代理服务器地址，例如 socks5://user:pass@127.0.0.1:1080/',
        'Enter proxy URL': '请输入代理地址',
        'Request Log': '请求日志',
        'Enable request logging for debugging': '开启请求日志，便于调试',
        'Request Retry': '请求重试次数',
        'Number of retry attempts for failed requests': '请求失败后的重试次数',
        'Switch Project on Quota Exceeded': '额度超限时切换项目',
        'Automatically switch to another project when quota is exceeded': '当额度用尽时自动切换到其他项目',
        'Switch Preview Model on Quota Exceeded': '额度超限时切换预览模型',
        'Automatically switch to preview model when quota is exceeded': '当额度用尽时自动切换到预览模型',
        'Loading access tokens...': '正在加载访问令牌...',
        'Loading authentication files...': '正在加载认证文件...',
        'Gemini API Keys': 'Gemini API 密钥',
        'Codex API Keys': 'Codex API 密钥',
        'Claude Code API Keys': 'Claude Code API 密钥',
        'Loading Gemini API keys...': '正在加载 Gemini API 密钥...',
        'Loading Codex API keys...': '正在加载 Codex API 密钥...',
        'Loading Claude API keys...': '正在加载 Claude API 密钥...',
        'OpenAI Compatibility Providers': 'OpenAI 兼容提供商',
        'Loading OpenAI compatibility providers...': '正在加载 OpenAI 兼容提供商...',
        'Confirm Delete': '确认删除',
        'Are you sure you want to delete this API key? This action cannot be undone.': '确定要删除这个 API 密钥吗？此操作无法撤销。',
        'Delete': '删除',
        'Add API Key': '添加 API 密钥',
        'API Key *': 'API 密钥 *',
        'API Key': 'API 密钥',
        'Enter API key': '请输入 API 密钥',
        'Base URL *': '基础地址 *',
        'Base URL': '基础地址',
        'Excluded Models': '排除模型',
        'Headers (JSON)': '请求头（JSON）',
        'Optional proxy URL for API requests': '可选，为当前 API 请求单独指定代理地址',
        'Comma-separated model IDs to exclude': '用英文逗号分隔要排除的模型 ID',
        'Access Token *': '访问令牌 *',
        'Add Access Token': '添加访问令牌',
        'Enter access token': '请输入访问令牌',
        'Add Provider': '添加提供商',
        'Provider Name *': '提供商名称 *',
        'Provider Name': '提供商名称',
        'e.g., openrouter': '例如：openrouter',
        'API Keys *': 'API 密钥 *',
        'API Keys': 'API 密钥',
        'Enter API key and optional proxy URL per row': '每一行填写一个 API 密钥，可选填写对应代理地址',
        'Models': '模型映射',
        'Model name': '模型名称',
        'Alias name': '别名',
        'Enter model name and alias name. Leave empty if no custom models.': '填写模型名称与别名；如果没有自定义映射，可以留空。',
        'Reset': '重置',
        'Apply': '应用',
        'New': '新建',
        'Download': '下载',
        'Gemini CLI': 'Gemini CLI',
        'Gemini WEB': 'Gemini 网页版',
        'Claude Code': 'Claude Code',
        'Codex': 'Codex',
        'Qwen Code': 'Qwen Code',
        'Vertex': 'Vertex',
        'iFlow': 'iFlow',
        'Antigravity': 'Antigravity',
        'Local File': '本地文件',
        'No Gemini API Keys': '暂无 Gemini API 密钥',
        'Add your first Gemini API key to get started': '添加第一个 Gemini API 密钥后即可开始使用',
        'No Codex API Keys': '暂无 Codex API 密钥',
        'Add your first Codex API key to get started': '添加第一个 Codex API 密钥后即可开始使用',
        'No Claude API Keys': '暂无 Claude API 密钥',
        'Add your first Claude API key to get started': '添加第一个 Claude API 密钥后即可开始使用',
        'No Access Tokens': '暂无访问令牌',
        'Add your first access token to get started': '添加第一个访问令牌后即可开始使用',
        'No authentication files': '暂无认证文件',
        'Upload authentication files to manage them here': '上传或创建认证文件后，可在这里统一管理',
        'No OpenAI Compatibility Providers': '暂无 OpenAI 兼容提供商',
        'Add your first provider to get started': '添加第一个提供商后即可开始使用',
        'Edit': '编辑',
        'Edit API Key': '编辑 API 密钥',
        'Edit Access Token': '编辑访问令牌',
        'Edit Provider': '编辑提供商',
        'Proxy URL (optional)': '代理地址（可选）',
        'Model name': '模型名称',
        'Alias name': '别名',
        'Type:': '类型：',
        'Modified:': '修改时间：',
        'Select All': '全选',
        'Unselect All': '取消全选',
        'Deleting...': '删除中...',
        'Downloading...': '下载中...',
        'Gemini WEB Authentication': 'Gemini 网页版认证',
        'Please enter your Gemini Web cookies:': '请输入你的 Gemini 网页版 Cookie：',
        'Secure-1PSID:': 'Secure-1PSID：',
        'Enter Secure-1PSID': '请输入 Secure-1PSID',
        'Secure-1PSIDTS:': 'Secure-1PSIDTS：',
        'Enter Secure-1PSIDTS': '请输入 Secure-1PSIDTS',
        'Email:': '邮箱：',
        'Enter your email address': '请输入你的邮箱地址',
        'Confirm': '确认',
        'iFlow Cookie Import': '导入 iFlow Cookie',
        'Cookie *': 'Cookie *',
        'Paste iFlow cookie here': '请将 iFlow Cookie 粘贴到这里',
        'Vertex Credential Import': '导入 Vertex 凭证',
        'Service Account JSON *': '服务账号 JSON *',
        'Location': '区域',
        'Import': '导入',
        'Codex Authentication': 'Codex 认证',
        'Claude Code Authentication': 'Claude Code 认证',
        'Gemini CLI Authentication': 'Gemini CLI 认证',
        'Qwen Code Authentication': 'Qwen Code 认证',
        'iFlow Authentication': 'iFlow 认证',
        'Antigravity Authentication': 'Antigravity 认证',
        'Please copy the link below and open it in your browser, or click the "Open Link" button directly:': '请复制下面的链接到浏览器打开，或者直接点击“打开链接”按钮：',
        'Please copy the link below and open it in your browser to complete Antigravity authentication:': '请复制下面的链接到浏览器打开，完成 Antigravity 认证：',
        'Copy Link': '复制链接',
        'Open Link': '打开链接',
        'Waiting for authentication to complete...': '正在等待认证完成...',
        'Please enter Google Cloud Project ID (optional):': '请输入 Google Cloud Project ID（可选）：',
        'Enter Project ID (optional)': '请输入 Project ID（可选）',
        'If no Project ID is entered, the default project will be used': '如果不填写 Project ID，将使用默认项目',
        'Applying...': '应用中...',
        'Checking...': '检查中...',
        'Updating...': '更新中...',
        'Checking version...': '正在检查版本...',
        'Download completed!': '下载完成！',
        'Current version:': '当前版本：',
        'Latest version:': '最新版本：'
    };

    const regexRules = [
        [/^Current version: (.+)\nLatest version: (.+)\n\nDo you want to update to the latest version\?$/, (_, cur, latest) => `当前版本：${cur}\n最新版本：${latest}\n\n是否更新到最新版本？`],
        [/^Failed to update CLIProxyAPI: (.+)$/, (_, detail) => `更新 CLIProxyAPI 失败：${detail}`],
        [/^Error updating CLIProxyAPI: (.+)$/, (_, detail) => `更新 CLIProxyAPI 时出错：${detail}`],
        [/^Failed to set password: (.+)$/, (_, detail) => `设置密码失败：${detail}`],
        [/^Error setting password: (.+)$/, (_, detail) => `设置密码时出错：${detail}`],
        [/^Connection error: (.+)$/, (_, detail) => `连接错误：${detail}`],
        [/^Reason: (.+)$/, (_, detail) => `原因：${detail}`],
        [/^CLIProxyAPI process exited abnormally, exit code: (.+)$/, (_, code) => `CLIProxyAPI 进程异常退出，退出码：${code}`],
        [/^CLIProxyAPI (.+) downloaded and extracted successfully!$/, (_, version) => `CLIProxyAPI ${version} 下载并解压成功！`],
        [/^CLIProxyAPI (.+) is already the latest version!$/, (_, version) => `CLIProxyAPI ${version} 已经是最新版本！`],
        [/^Operation failed: (.+)$/, (_, detail) => `操作失败：${detail}`],
        [/^Deleted (\d+) file\(s\) successfully$/, (_, count) => `成功删除 ${count} 个文件`],
        [/^Failed to delete (\d+) file\(s\)$/, (_, count) => `删除失败，共有 ${count} 个文件未删除`],
        [/^Uploaded (\d+) file\(s\) successfully$/, (_, count) => `成功上传 ${count} 个文件`],
        [/^Downloaded (\d+) file\(s\) successfully$/, (_, count) => `成功下载 ${count} 个文件`],
        [/^Failed to download (\d+) file\(s\)$/, (_, count) => `下载失败，共有 ${count} 个文件未下载`],
        [/^Creating new (.+) auth file\.\.\.$/, (_, type) => `正在创建新的 ${translate(type)} 认证文件...`],
        [/^Failed to save Gemini Web tokens: (.+)$/, (_, detail) => `保存 Gemini 网页版令牌失败：${detail}`],
        [/^Failed to save iFlow cookie: (.+)$/, (_, detail) => `保存 iFlow Cookie 失败：${detail}`],
        [/^iFlow cookie saved(?: for (.+))?$/, (_, email) => email ? `iFlow Cookie 已保存：${email}` : 'iFlow Cookie 已保存'],
        [/^Vertex credential imported(.+)$/, (_, detail) => `Vertex 凭证已导入${detail}`],
        [/^Failed to import Vertex credential: (.+)$/, (_, detail) => `导入 Vertex 凭证失败：${detail}`],
        [/^Failed to import Vertex credential$/, () => '导入 Vertex 凭证失败'],
        [/^Failed to copy link: (.+)$/, (_, detail) => `复制链接失败：${detail}`],
        [/^Failed to open link: (.+)$/, (_, detail) => `打开链接失败：${detail}`],
        [/^Authentication link opened in browser$/, () => '认证链接已在浏览器中打开'],
        [/^Link copied to clipboard$/, () => '链接已复制到剪贴板'],
        [/^Please switch to Third Party API Keys tab to manage keys$/, () => '请切换到“第三方 API 密钥”页面后再管理密钥'],
        [/^Please switch to Access Token tab to manage access tokens$/, () => '请切换到“访问令牌”页面后再管理访问令牌'],
        [/^Please switch to OpenAI Compatibility tab to manage providers$/, () => '请切换到“OpenAI 兼容提供商”页面后再管理提供商'],
        [/^Please fill in this field$/, () => '请填写此字段'],
        [/^Headers must be a JSON object$/, () => '请求头必须是 JSON 对象'],
        [/^Headers must be valid JSON$/, () => '请求头必须是合法的 JSON'],
        [/^This access token already exists$/, () => '这个访问令牌已存在'],
        [/^This provider name already exists$/, () => '这个提供商名称已存在'],
        [/^This API key already exists$/, () => '这个 API 密钥已存在'],
        [/^This alias name already exists$/, () => '这个别名已存在'],
        [/^Please enter password$/, () => '请输入密码'],
        [/^Please confirm password$/, () => '请确认密码'],
        [/^Passwords do not match$/, () => '两次输入的密码不一致'],
        [/^Password must be at least 6 characters$/, () => '密码长度至少需要 6 位'],
        [/^Password set successfully!$/, () => '密码设置成功！'],
        [/^Password must be set to use Local mode$/, () => '本地模式必须先设置密码才能使用'],
        [/^Please enter a remote URL$/, () => '请输入远程地址'],
        [/^Please enter a password$/, () => '请输入密码'],
        [/^Password incorrect$/, () => '密码错误'],
        [/^Server address error$/, () => '服务器地址错误'],
        [/^Connecting\.\.\.$/, () => '正在连接...'],
        [/^This feature requires Tauri environment$/, () => '此功能需要在 Tauri 桌面环境中使用'],
        [/^Error checking version: (.+)$/, (_, detail) => `检查版本时出错：${detail}`],
        [/^Failed to check version: (.+)$/, (_, detail) => `检查版本失败：${detail}`],
        [/^Network error$/, () => '网络错误'],
        [/^Failed to load API keys$/, () => '加载 API 密钥失败'],
        [/^Failed to load Gemini API keys$/, () => '加载 Gemini API 密钥失败'],
        [/^Failed to load Codex API keys$/, () => '加载 Codex API 密钥失败'],
        [/^Failed to load Claude API keys$/, () => '加载 Claude API 密钥失败'],
        [/^Failed to load OpenAI providers$/, () => '加载 OpenAI 兼容提供商失败'],
        [/^Failed to load Access Token keys$/, () => '加载访问令牌失败'],
        [/^Failed to load settings$/, () => '加载设置失败'],
        [/^Failed to reset settings$/, () => '重置设置失败'],
        [/^No changes to apply in (.+)$/, (_, tab) => `${translate(tab)} 没有可应用的改动`],
        [/^Applied (\d+) (.+) setting\(s\) successfully$/, (_, count, tab) => `成功应用 ${count} 项${translate(tab)}设置`],
        [/^Failed to apply (\d+) setting\(s\)$/, (_, count) => `应用失败，共有 ${count} 项设置未成功`],
        [/^Port configuration saved, restarting CLIProxyAPI process\.\.\.$/, () => '端口配置已保存，正在重启 CLIProxyAPI 进程...'],
        [/^Auto-start enabled successfully$/, () => '已成功开启开机自启'],
        [/^Failed to enable auto-start$/, () => '开启开机自启失败'],
        [/^Auto-start disabled successfully$/, () => '已成功关闭开机自启'],
        [/^Failed to disable auto-start$/, () => '关闭开机自启失败'],
        [/^Failed to update auto-start setting$/, () => '更新开机自启设置失败'],
        [/^CLIProxyAPI process restarted successfully!$/, () => 'CLIProxyAPI 进程重启成功！'],
        [/^(.+) reset to server config$/, (_, tab) => `${translate(tab)} 已恢复为服务器配置`],
        [/^Failed to start (.+) authentication flow: (.+)$/, (_, type, detail) => `启动${translate(type)}认证流程失败：${detail}`],
        [/^(.+) authentication completed!$/, (_, type) => `${translate(type)}认证完成！`],
        [/^(.+) Authentication completed!$/, (_, type) => `${translate(type)}认证完成！`],
        [/^(.+) Authentication failed: (.+)$/, (_, type, detail) => `${translate(type)}认证失败：${detail}`],
        [/^Error occurred during (.+) Authentication: (.+)$/, (_, type, detail) => `${translate(type)}认证过程中出错：${detail}`],
        [/^Please enter email, Secure-1PSID and Secure-1PSIDTS$/, () => '请输入邮箱、Secure-1PSID 和 Secure-1PSIDTS'],
        [/^Gemini Web tokens saved successfully$/, () => 'Gemini 网页版令牌保存成功'],
        [/^Please select only JSON files\. Invalid files: (.+)$/, (_, detail) => `只能选择 JSON 文件。无效文件：${detail}`],
        [/^Failed to upload files$/, () => '上传文件失败'],
        [/^Failed to download files$/, () => '下载文件失败'],
        [/^Please select a service account JSON file$/, () => '请选择服务账号 JSON 文件'],
        [/^Service account file must be a \.json file$/, () => '服务账号文件必须是 .json 文件'],
        [/^Please enter iFlow cookie$/, () => '请输入 iFlow Cookie'],
        [/^Please enter Google Cloud Project ID \(optional\):$/, () => '请输入 Google Cloud Project ID（可选）：'],
        [/^Waiting for authentication to complete\.\.\.$/, () => '正在等待认证完成...']
    ];

    function translate(input) {
        if (typeof input !== 'string') return input;
        const text = input.trim();
        if (!text) return input;
        if (exactMap[text]) return input.replace(text, exactMap[text]);
        for (const [pattern, replacer] of regexRules) {
            if (pattern.test(text)) {
                return input.replace(text, text.replace(pattern, replacer));
            }
        }
        return input;
    }

    function translateAttributes(element) {
        if (!element || element.nodeType !== Node.ELEMENT_NODE) return;
        ['placeholder', 'title', 'aria-label'].forEach((attr) => {
            const value = element.getAttribute(attr);
            if (value) {
                const translated = translate(value);
                if (translated !== value) {
                    element.setAttribute(attr, translated);
                }
            }
        });

        if (element.tagName === 'INPUT' && ['button', 'submit'].includes((element.type || '').toLowerCase())) {
            if (element.value) {
                const translated = translate(element.value);
                if (translated !== element.value) {
                    element.value = translated;
                }
            }
        }
    }

    function translateTextNode(node) {
        if (!node || node.nodeType !== Node.TEXT_NODE) return;
        const original = node.nodeValue;
        const translated = translate(original);
        if (translated !== original) {
            node.nodeValue = translated;
        }
    }

    function walk(root) {
        if (!root) return;
        if (root.nodeType === Node.TEXT_NODE) {
            translateTextNode(root);
            return;
        }
        if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) {
            return;
        }

        if (root.nodeType === Node.ELEMENT_NODE) {
            translateAttributes(root);
        }

        const childNodes = root.childNodes ? Array.from(root.childNodes) : [];
        childNodes.forEach((child) => walk(child));
    }

    function applyTranslations() {
        walk(document.documentElement);
    }

    window.EasyCLII18n = {
        translate,
        applyTranslations
    };

    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.type === 'characterData') {
                translateTextNode(mutation.target);
            }
            if (mutation.type === 'childList') {
                mutation.addedNodes.forEach((node) => walk(node));
            }
            if (mutation.type === 'attributes' && mutation.target) {
                translateAttributes(mutation.target);
            }
        });
    });

    document.addEventListener('DOMContentLoaded', () => {
        applyTranslations();
        observer.observe(document.documentElement, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: ['placeholder', 'title', 'aria-label', 'value']
        });
    });
})();
