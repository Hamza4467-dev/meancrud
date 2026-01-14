import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Student } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  // Replace with actual API URL when ready
  private apiUrl = 'https://api.example.com/students';

  // Temporary dummy data until API is ready
  private students: Student[] = [
    { id: 1, name: 'Ali Khan', class: '10th', age: 16, address: 'Lahore', email: 'ali@test.com', phone: '03001234567', active: true },
    { id: 2, name: 'Usama Iqbal', class: '9th', age: 15, address: 'Karachi', email: 'usama@test.com', phone: '03111234567', active: true },
    { id: 3, name: 'Hamza Ahmed', class: '8th', age: 14, address: 'Islamabad', email: 'hamza@test.com', phone: '03221234567', active: false },
  ];

  constructor(private http: HttpClient) { }

  getStudents(): Observable<Student[]> {
    // Replace with actual API call: return this.http.get<Student[]>(this.apiUrl);
    return of(this.students);
  }

  addStudent(student: Student): Observable<Student> {
    student.id = this.students.length ? Math.max(...this.students.map(s => s.id)) + 1 : 1;
    this.students.push(student);
    // Replace with API POST: return this.http.post<Student>(this.apiUrl, student);
    return of(student);
  }

  updateStudent(student: Student): Observable<Student> {
    const index = this.students.findIndex(s => s.id === student.id);
    if (index !== -1) this.students[index] = { ...student };
    // Replace with API PUT: return this.http.put<Student>(`${this.apiUrl}/${student.id}`, student);
    return of(student);
  }

  deleteStudent(id: number): Observable<void> {
    this.students = this.students.filter(s => s.id !== id);
    // Replace with API DELETE: return this.http.delete<void>(`${this.apiUrl}/${id}`);
    return of();
  }

  toggleStatus(id: number): Observable<Student | undefined> {
    const student = this.students.find(s => s.id === id);
    if (student) student.active = !student.active;
    // Replace with API PATCH: return this.http.patch<Student>(`${this.apiUrl}/${id}`, { active: student?.active });
    return of(student);
  }
}
