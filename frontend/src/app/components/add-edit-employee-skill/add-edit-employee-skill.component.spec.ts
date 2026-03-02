import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditEmployeeSkillComponent } from './add-edit-employee-skill.component';

describe('AddEditEmployeeSkillComponent', () => {
  let component: AddEditEmployeeSkillComponent;
  let fixture: ComponentFixture<AddEditEmployeeSkillComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditEmployeeSkillComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditEmployeeSkillComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
