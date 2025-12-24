import { Component, effect, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatRipple } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltip } from '@angular/material/tooltip';
import { RouterLink } from '@angular/router';
import { UserInfo } from '../../services/user-info';
import { MatDialog } from '@angular/material/dialog';
import { UploadVideoDialog } from '../../dialogs/upload-video-dialog/upload-video-dialog';

@Component({
  selector: 'app-header',
  imports: [
    MatButtonModule,
    MatIconModule,
    MatRipple,
    RouterLink,
    MatTooltip
],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  readonly dialog = inject(MatDialog);
  user;

  constructor(private userInfo: UserInfo) {
    this.user = this.userInfo.user;
  };

  openUploadVideoDialog() {
    const dialogRef = this.dialog.open(UploadVideoDialog, {
      width: '600px',
      height: '380px',
    });
  }

  get userNameFirstLetter() {
    return this.user()?.username.slice(0, 1).toUpperCase();
  }
}
