import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MiniSidebar } from './mini-sidebar';

describe('MiniSidebar', () => {
  let component: MiniSidebar;
  let fixture: ComponentFixture<MiniSidebar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MiniSidebar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MiniSidebar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
