import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('lab1');

  studentName = signal('');
  studentEmail = signal('');
  studentUsername = signal('');
  studentPassword = signal('');
  studentCourse = signal('');

  students: any[] = [];

  constructor(private firestore: Firestore){
    const studentsCollection = collection(this.firestore, 'students');
    collectionData(studentsCollection, {idField: 'id'})
    .subscribe(data => {
      this.students = data;
    });
  }

  addStudent (){
    const name = this.studentName();
    const course = this.studentCourse();
    const email = this.studentEmail();
    const username = this.studentUsername();
    const password = this.studentPassword();
    if (name){
      const studentsCollection = collection(this.firestore, 'students');
      addDoc(studentsCollection, {name,email,course,username,password});
      this.studentName.set('')
      this.studentCourse.set('')
      this.studentEmail.set('')
      this.studentUsername.set('')
      this.studentPassword.set('')
    }
  }

  deleteStudent(id:string){
    const studentDoc = doc(this.firestore, `students/${id}`);
    deleteDoc(studentDoc);
  }

  updateStudent(id:string, newName: string, newEmail: string, newUsername: string, newPassword: string, newCourse: string){
    const studentDoc = doc(this.firestore, `students/${id}`);
    updateDoc(studentDoc, {name:newName, email:newEmail, username:newUsername, password:newPassword, course:newCourse})
  }
}
