import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogContent, MatDialogActions } from "@angular/material/dialog";
import { MatIconModule } from '@angular/material/icon';
import { HttpVideoService } from '../../services/http-video-service';

@Component({
  selector: 'app-upload-video-dialog',
  imports: [
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule
],
  templateUrl: './upload-video-dialog.html',
  styleUrl: './upload-video-dialog.scss',
})
export class UploadVideoDialog {
  readonly dialogRef = inject(MatDialogRef<UploadVideoDialog>);
  readonly data = inject(MAT_DIALOG_DATA);
  mainForm: FormGroup;
  thumbnailPreview: string | ArrayBuffer | null = null;

  constructor(private fb: FormBuilder, private cdr: ChangeDetectorRef, private videoService: HttpVideoService) {
    this.mainForm = this.fb.group({
      title: ['', [Validators.required, Validators.max(50)]],
      description: ['', [Validators.required, Validators.max(500)]],
      thumbnail: [null, [Validators.required]],
      video: [null, [Validators.required]],
    })
  };

  onTitleInput() {
    console.log(this.mainForm.get('title')?.value);
  }
  
  onThumbnailChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;
    
    const file = input.files[0];
    this.mainForm.patchValue({ thumbnail: file });
    this.mainForm.get('thumbnail')?.updateValueAndValidity();

    
    // Preview
    const reader = new FileReader();
    reader.onload = () => {
      this.thumbnailPreview = reader.result;
      this.cdr.detectChanges();
    };
    reader.readAsDataURL(file);
  };

  onVideoChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files?.length) return;
    
    const file = input.files[0];
    this.mainForm.patchValue({ video: file });
    this.mainForm.get('video')?.updateValueAndValidity();
  }
  
  onSubmit(event: Event) {
    if (!this.mainForm.valid) {
      alert('Complete your video info!');
    };

    const formData = new FormData();
    formData.append('title', this.mainForm.get('title')?.value);
    formData.append('description', this.mainForm.get('description')?.value);
    formData.append('thumbnail', this.mainForm.get('thumbnail')?.value);
    formData.append('video', this.mainForm.get('video')?.value);

    this.videoService.uploadVideo(formData).subscribe({
      next: (res) => {
        this.dialogRef.close();
      },
      error: (err) => {
        alert('An error happened while uploading the video');
      }
    })
  }

  close() {
    this.dialogRef.close();
  }
}
