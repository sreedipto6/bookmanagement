import { Component, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface Book {
  id: number;
  title: string;
  author: string;
  category: string;
  status: string;
}

interface Student {
  id: number;
  name: string;
  email: string;
  class: string;
  status: string;
}

interface Teacher {
  id: number;
  name: string;
  email: string;
  subject: string;
  status: string;
}

@Component({
  selector: 'app-home',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  bookForm!: FormGroup;
  studentForm!: FormGroup;
  teacherForm!: FormGroup;

  books: Book[] = [];
  students: Student[] = [];
  teachers: Teacher[] = [];

  isEditingBook = false;
  isEditingStudent = false;
  isEditingTeacher = false;
  editingId = 0;
  deleteId = 0;

  @ViewChild('closeBookModal') closeBookModal!: ElementRef;
  @ViewChild('closeStudentModal') closeStudentModal!: ElementRef;
  @ViewChild('closeTeacherModal') closeTeacherModal!: ElementRef;
  @ViewChild('closeDeleteBookModal') closeDeleteBookModal!: ElementRef;
  @ViewChild('closeDeleteStudentModal') closeDeleteStudentModal!: ElementRef;
  @ViewChild('closeDeleteTeacherModal') closeDeleteTeacherModal!: ElementRef;

  constructor(private fb: FormBuilder) {
    this.initializeForms();
  }

  private closeModal(modalRef: ElementRef) {
    if (modalRef && modalRef.nativeElement) {
      modalRef.nativeElement.click();
    }
  }

  private initializeForms() {
    // Book form initialization
    this.bookForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      author: ['', [Validators.required, Validators.minLength(3)]],
      category: ['', Validators.required]
    });

    // Student form initialization
    this.studentForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      class: ['', Validators.required]
    });

    // Teacher form initialization
    this.teacherForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required]
    });
  }

  // Book handlers
  onBookSubmit() {
    if (this.bookForm.valid) {
      const formValue = this.bookForm.value;
      if (this.isEditingBook) {
        const index = this.books.findIndex(book => book.id === this.editingId);
        if (index !== -1) {
          this.books[index] = {
            ...this.books[index],
            title: formValue.title,
            author: formValue.author,
            category: formValue.category
          };
          this.isEditingBook = false;
        }
      } else {
        const newBook: Book = {
          id: this.books.length + 1,
          title: formValue.title,
          author: formValue.author,
          category: formValue.category,
          status: 'Available'
        };
        this.books.push(newBook);
      }
      console.log('Book Form Values:', formValue);
      this.bookForm.reset();
      this.closeModal(this.closeBookModal);
    } else {
      this.markFormGroupTouched(this.bookForm);
    }
  }

  editBook(book: Book) {
    this.isEditingBook = true;
    this.editingId = book.id;
    this.bookForm.patchValue({
      title: book.title,
      author: book.author,
      category: book.category
    });
  }

  // Student handlers
  onStudentSubmit() {
    if (this.studentForm.valid) {
      const formValue = this.studentForm.value;
      if (this.isEditingStudent) {
        const index = this.students.findIndex(student => student.id === this.editingId);
        if (index !== -1) {
          this.students[index] = {
            ...this.students[index],
            name: formValue.name,
            email: formValue.email,
            class: formValue.class
          };
          this.isEditingStudent = false;
        }
      } else {
        const newStudent: Student = {
          id: this.students.length + 1,
          name: formValue.name,
          email: formValue.email,
          class: formValue.class,
          status: 'Active'
        };
        this.students.push(newStudent);
      }
      console.log('Student Form Values:', formValue);
      this.studentForm.reset();
      this.closeModal(this.closeStudentModal);
    } else {
      this.markFormGroupTouched(this.studentForm);
    }
  }

  editStudent(student: Student) {
    this.isEditingStudent = true;
    this.editingId = student.id;
    this.studentForm.patchValue({
      name: student.name,
      email: student.email,
      class: student.class
    });
  }

  // Teacher handlers
  onTeacherSubmit() {
    if (this.teacherForm.valid) {
      const formValue = this.teacherForm.value;
      if (this.isEditingTeacher) {
        const index = this.teachers.findIndex(teacher => teacher.id === this.editingId);
        if (index !== -1) {
          this.teachers[index] = {
            ...this.teachers[index],
            name: formValue.name,
            email: formValue.email,
            subject: formValue.subject
          };
          this.isEditingTeacher = false;
        }
      } else {
        const newTeacher: Teacher = {
          id: this.teachers.length + 1,
          name: formValue.name,
          email: formValue.email,
          subject: formValue.subject,
          status: 'Active'
        };
        this.teachers.push(newTeacher);
      }
      console.log('Teacher Form Values:', formValue);
      this.teacherForm.reset();
      this.closeModal(this.closeTeacherModal);
    } else {
      this.markFormGroupTouched(this.teacherForm);
    }
  }

  editTeacher(teacher: Teacher) {
    this.isEditingTeacher = true;
    this.editingId = teacher.id;
    this.teacherForm.patchValue({
      name: teacher.name,
      email: teacher.email,
      subject: teacher.subject
    });
  }

  // Delete handlers
  openDeleteBookModal(bookId: number) {
    this.deleteId = bookId;
  }

  openDeleteStudentModal(studentId: number) {
    this.deleteId = studentId;
  }

  openDeleteTeacherModal(teacherId: number) {
    this.deleteId = teacherId;
  }

  confirmDeleteBook() {
    const index = this.books.findIndex(book => book.id === this.deleteId);
    if (index !== -1) {
      this.books.splice(index, 1);
      console.log('Book deleted successfully');
      this.closeModal(this.closeDeleteBookModal);
    }
  }

  confirmDeleteStudent() {
    const index = this.students.findIndex(student => student.id === this.deleteId);
    if (index !== -1) {
      this.students.splice(index, 1);
      console.log('Student deleted successfully');
      this.closeModal(this.closeDeleteStudentModal);
    }
  }

  confirmDeleteTeacher() {
    const index = this.teachers.findIndex(teacher => teacher.id === this.deleteId);
    if (index !== -1) {
      this.teachers.splice(index, 1);
      console.log('Teacher deleted successfully');
      this.closeModal(this.closeDeleteTeacherModal);
    }
  }

  // Helper method to mark all fields as touched
  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }

  // Form validation helpers
  isFieldInvalid(form: FormGroup, field: string): boolean {
    const control = form.get(field);
    return control ? (control.invalid && (control.dirty || control.touched)) : false;
  }

  getErrorMessage(form: FormGroup, field: string): string {
    const control = form.get(field);
    if (control?.errors) {
      if (control.errors['required']) return 'This field is required';
      if (control.errors['minlength']) return 'Minimum length is 3 characters';
      if (control.errors['email']) return 'Please enter a valid email';
    }
    return '';
  }
}
