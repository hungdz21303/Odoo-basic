/** @odoo-module **/
import {registry} from "@web/core/registry";
import {useService} from "@web/core/utils/hooks";
const {Component, useState, onWillStart} = owl;

export class TodoTask extends Component {
    setup() {
        this.state = useState({
            taskList: [
                {id: 1, name: "Task 1"},
                {id: 2, name: "Task 2"},
                {id: 3, name: "Task 3"},    
            ],
        });
    }
    addTask() {
        this.state.taskList.push(this.state.taskList.length + 1);
    }
}

registry.category("actions").add("todo_task", TodoTask);
TodoTask.template = 'owl.TodoTask';

