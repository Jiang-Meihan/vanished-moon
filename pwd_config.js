var PWD = {
    YUANYANG: 'MTk5NzA5MDM=',

    LOGIN_USER: 'WVBOWVVFTUlORw==',  
    LOGIN_PASS: 'MTk5NzA4MjE=',  

    DIARY_WORD1: 'ZGVmZWF0',    
    DIARY_WORD2: 'aW5qdXN0aWNl',  
    DIARY_WORD3: 'c2Vl',            
    DIARY_WORD4: 'anVzdGljZQ==',   
    DIARY_WORD5: 'ZG9uZQ==',        

    ZHAOYONGGANG: '6LW15aSn5YuH'  
};

function decodePwd(encoded) {
    try {
        return atob(encoded);
    } catch(e) {
        return '';
    }
}