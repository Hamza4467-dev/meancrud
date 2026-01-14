import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Student } from '../../shared/core/models/student.model';
import { StudentService } from '../../shared/core/services/student-list.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {

  students$!: Observable<Student[]>;
  studentForm!: FormGroup;
  isModalOpen = false;
  editingStudent: Student | null = null;
  isDeleteModalOpen = false;
  studentToDelete: Student | null = null;
  constructor(private fb: FormBuilder, private studentService: StudentService) {
    this.studentForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      class: ['', Validators.required],
      age: ['', [Validators.required, Validators.min(5), Validators.max(100)]],
      address: ['', [Validators.required, Validators.minLength(5)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10,15}$/)]],
    });
  }

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.students$ = this.studentService.getStudents();
  }

  trackByStudentId(index: number, student: Student) {
    return student.id;
  }

  addStudent() {
    this.editingStudent = null;
    this.studentForm.reset();
    this.isModalOpen = true;
  }

  editStudent(student: Student) {
    this.editingStudent = student;
    this.studentForm.patchValue(student);
    this.isModalOpen = true;
  }

  openDeleteConfirm(student: Student) {
    this.studentToDelete = student;
    this.isDeleteModalOpen = true;
  }
  confirmDelete() {
    if (!this.studentToDelete) return;

    this.studentService
      .deleteStudent(this.studentToDelete.id)
      .subscribe(() => {
        this.loadStudents();
        this.closeDeleteModal();
      });
  }
  closeDeleteModal() {
    this.isDeleteModalOpen = false;
    this.studentToDelete = null;
  }
  toggleStatus(student: Student) {
    this.studentService.toggleStatus(student.id).subscribe(() => this.loadStudents());
  }

  closeModal() {
    this.isModalOpen = false;
    this.studentForm.reset();
  }

  submitForm() {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const formValue = this.studentForm.value;

    if (this.editingStudent) {
      const updatedStudent: Student = { ...this.editingStudent, ...formValue };
      this.studentService.updateStudent(updatedStudent).subscribe(() => this.loadStudents());
    } else {
      const newStudent: Student = { ...formValue, active: true, id: 0 };
      this.studentService.addStudent(newStudent).subscribe(() => this.loadStudents());
    }

    this.closeModal();
  }

  // Helper to show errors in template
  get f() {
    return this.studentForm.controls;
  }
}
