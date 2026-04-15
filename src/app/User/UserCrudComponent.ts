import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {UserService} from './UserService';
import {User} from './User';



@Component({
  selector: 'app-user-crud',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './UserCrudFormComponent.html',
  styleUrls: ['./FormComponentStyles.css']
})
export class UserCrudComponent implements OnInit {
  users: User[] = [];
  userForm: User = { name: '', email: '' };
  editingId: number | null = null;
  loading = false;
  error = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.userService.getUsers().subscribe({
      next: (data) => {
        console.log('Loaded users:', data);
        console.log('Is array:', Array.isArray(data));
        console.log('Count:', data?.length);
        this.loading = false;
        this.users = data;

      },
      error: (err) => {
        console.error('GET users failed:', err);
        this.error = 'Failed to load users';
        this.loading = false;
      }
    });
  }

  saveUser(): void {
    if (!this.userForm.name || !this.userForm.email) {
      this.error = 'Name and email are required';
      return;
    }

    this.error = '';

    if (this.editingId === null) {
      this.userService.createUser(this.userForm).subscribe({
        next: (createdUser) => {
          console.log('Created user:', createdUser);
          this.resetForm();
          this.loadUsers();
        },
        error: (err) => {
          console.error('POST user failed:', err);
          this.error = 'Failed to create user';
        }
      });
    } else {
      this.userService.updateUser(this.editingId, this.userForm).subscribe({
        next: () => {
          this.resetForm();
          this.loadUsers();
        },
        error: (err) => {
          console.error('PUT user failed:', err);
          this.error = 'Failed to update user';
        }
      });
    }
  }

  editUser(user: User): void {
    this.editingId = user.id ?? null;
    this.userForm = {
      name: user.name,
      email: user.email
    };
  }

  deleteUser(id: number | undefined): void {
    if (id == null) return;

    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => this.loadUsers(),
        error: () => this.error = 'Failed to delete user'
      });
    }
  }

  resetForm(): void {
    this.userForm = { name: '', email: '' };
    this.editingId = null;
    this.error = '';
  }
}
