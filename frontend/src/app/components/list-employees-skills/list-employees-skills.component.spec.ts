import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListEmployeesSkillsComponent } from './list-employees-skills.component';

describe('ListEmployeesSkillsComponent', () => {
  let component: ListEmployeesSkillsComponent;
  let fixture: ComponentFixture<ListEmployeesSkillsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListEmployeesSkillsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListEmployeesSkillsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
