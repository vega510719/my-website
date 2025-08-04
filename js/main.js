// 等待文档加载完毕
document.addEventListener('DOMContentLoaded', function() {
    
    // 找到ID为 showAlertBtn 的按钮
    const alertButton = document.getElementById('showAlertBtn');

    // 为按钮添加点击事件监听器
    alertButton.addEventListener('click', function() {
        alert('你好！很高兴认识你！');
    });

});