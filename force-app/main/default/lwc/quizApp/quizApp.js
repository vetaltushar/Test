import { LightningElement } from 'lwc';

export default class QuizApp extends LightningElement {

    selected={}//storing answers
    correctAnswers = 0 //storing correct answers count
    isSubmitted = false //to check if form is submitted 
    myQuestions = [
        {id: 1, question: 'What is the capital of France?', answer: {a:'Paris', b:'London', c:'Berlin', d:'Madrid'}, correctAnswer: 'a'},
        {id: 2, question: 'What is 2 + 2 ?', answer: {a:'3', b:'4', c:'5', d:'6'}, correctAnswer: 'b'},
        {id: 3, question: 'What is the largest planet in our solar system?', answer: {a:'Earth', b:'Mars', c:'Jupiter', d:'Saturn'}, correctAnswer: 'c'},
    ]
    
//used for disabling the submit button
    get allNotSelected(){
        return Object.keys(this.selected).length !== this.myQuestions.length;
    }
    //for applying dynamic styling to our results
    get isScoredFull(){
        return `slds-text-heading_large ${this.myQuestions.length === this.correctAnswers?
            'slds-text-color_success' : 'slds-text-color_error'}`
    }
    //change handler get's called on every click on the options
        changehandler(event) {
        console.log("name",event.target.value)
        console.log("value",event.target.value)
        const { name, value } = event.target
        this.selected={...this.selected, [name]: value} //storing answers in selected object
   
    }
    //form submit handler
    handleSubmit(event) {
        event.preventDefault();     // Prevent default form submission  
        let correct = this.myQuestions.filter(item=>this.selected[item.id] === item.correctAnswer)
        this.correctAnswers = correct.length
        this.isSubmitted = true // Setting form as submitted
   
    }
    //form reset handler
    handleRestart(){
        this.selected = {} // Resetting selected answers
        this.correctAnswers = 0 // Resetting correct answers count
        this.isSubmitted = false // Resetting form submission status


    }
}