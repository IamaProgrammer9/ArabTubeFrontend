import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecommendationCategories } from './recommendation-categories';

describe('RecommendationCategories', () => {
  let component: RecommendationCategories;
  let fixture: ComponentFixture<RecommendationCategories>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecommendationCategories]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RecommendationCategories);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
