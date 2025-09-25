import { LightningElement, wire } from 'lwc';
import getAccountlist from '@salesforce/apex/AccountController.getAccountlist';
export default class ApexWireDemo extends LightningElement {
@wire(getAccountlist)
    accounts;

}