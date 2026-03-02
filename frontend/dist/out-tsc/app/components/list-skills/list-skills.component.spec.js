import { TestBed } from '@angular/core/testing';
import { ListSkillsComponent } from './list-skills.component';
describe('ListSkillsComponent', () => {
    let component;
    let fixture;
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ListSkillsComponent]
        })
            .compileComponents();
        fixture = TestBed.createComponent(ListSkillsComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
