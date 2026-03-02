import { TestBed } from '@angular/core/testing';
import { AddEditSkillComponent } from './add-edit-skill.component';
describe('AddEditSkillComponent', () => {
    let component;
    let fixture;
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [AddEditSkillComponent]
        })
            .compileComponents();
        fixture = TestBed.createComponent(AddEditSkillComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
