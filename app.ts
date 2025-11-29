import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  first_name : string = ''
  last_name : string = ''
  age  : number = 0
  gender : string = 'male';
  update_index: number = -1

  student_list:any [] = []

  save(){
    const id = Math.floor(Math.random() * 10000000)
    this.student_list.push( {
      id: id,
      first_name: this.first_name,
      last_name: this.last_name,
      age: this.age,
      gender: this.gender,
    }
     )
    this.clearForm()
  }

  deleteStudent(id: number){
   if (confirm('Are you sure you want to delete this student?')){
    let index = this.student_list.findIndex(x => x.id == id)
    this.student_list.splice(index, 1)
   }
  }
  getEdit(id:number){
    let index = this.student_list.findIndex(x => x.id == id)
    this.update_index = index

    this.first_name = this.student_list[index].first_name
    this.last_name = this.student_list[index].last_name
    this.age = this.student_list[index].age
    this.gender = this.student_list[index].gender
  }

  update(){
    this.student_list[this.update_index].first_name = this.first_name
    this.student_list[this.update_index].last_name = this.last_name
    this.student_list[this.update_index].age = this.age
    this.student_list[this.update_index].gender = this.gender
    this.clearForm()
  }
  clearForm()
  {
    this.first_name = ''
    this.last_name = ''
    this.age = 0 
    this.gender = 'male'
    this.update_index = -1

  }

}
