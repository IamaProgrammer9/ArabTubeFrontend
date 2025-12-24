import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadVideoDialog } from './upload-video-dialog';

describe('UploadVideoDialog', () => {
  let component: UploadVideoDialog;
  let fixture: ComponentFixture<UploadVideoDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UploadVideoDialog]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UploadVideoDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
