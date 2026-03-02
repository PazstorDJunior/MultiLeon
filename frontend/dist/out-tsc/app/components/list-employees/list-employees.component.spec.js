import { TestBed } from '@angular/core/testing';
import { ListEmployeesComponent } from './list-employees.component';
describe('ListEmployeesComponent', () => {
    let component;
    let fixture;
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ListEmployeesComponent]
        })
            .compileComponents();
        fixture = TestBed.createComponent(ListEmployeesComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
