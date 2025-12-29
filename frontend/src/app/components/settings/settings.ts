import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserList } from '../user-list/user-list';

@Component({
  selector: 'app-settings',
  imports: [CommonModule, RouterModule, UserList],
  templateUrl: './settings.html',
  styleUrl: './settings.css',
})
export class Settings implements OnInit {
  activeTab = 'users';

  ngOnInit(): void {
  }

  setTab(tab: string): void {
    this.activeTab = tab;
  }
}

