public with sharing class AccountController {
    @AuraEnabled(cacheable=true)
    public static List<Account> getAccountlist() {
        List<Account> accList = [SELECT Id, Name, Type, Industry FROM Account LIMIT 4];
        return accList;
    }
}