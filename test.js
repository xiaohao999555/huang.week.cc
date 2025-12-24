/**
 * @name 某网站自动签到
 * @description 使用 Shadowrocket 任务调度实现每日自动签到
 */

// 配置参数
const config = {
    url: "https://huang.wkee.cc/user/index.php?act=welfare",
    // 如果你的 Cookie 只是那一串字符，请尝试保持原样；如果不行，通常格式是 "PHPSESSID=你的Cookie"
    cookie: "107fae0b2851cd94fbdcbb740d8cbbdf", 
    ua: "Mozilla/5.0 (iPhone; CPU iPhone OS 15_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/15.0 Mobile/15E148 Safari/604.1"
};

const request = {
    url: config.url,
    headers: {
        "Cookie": config.cookie,
        "User-Agent": config.ua,
        "Referer": "https://huang.wkee.cc/user/index.php"
    }
};

$.httpClient.get(request, function(error, response, data) {
    if (error) {
        $.notification.post("签到失败", "网络错误", error);
        $.done();
    } else {
        if (response.status === 200) {
            // 简单判断返回内容，你可以根据实际结果修改关键词
            if (data.includes("签到成功") || data.includes("已签到") || data.includes("获得")) {
                $.notification.post("签到成功", "", "网站反馈: " + extractMessage(data));
            } else {
                $.notification.post("签到提醒", "可能已签到或需要重新登录", "查看返回内容");
                console.log("返回内容样本: " + data.slice(0, 200));
            }
        } else {
            $.notification.post("签到失败", "状态码: " + response.status, "");
        }
        $.done();
    }
});

// 提取网页中的简短提示信息（可选优化）
function extractMessage(html) {
    // 简单正则匹配，防止通知栏太长
    return "已执行签到操作，请进入页面确认。";
}
