import { TestBed } from '@angular/core/testing';
import { ListDepartmentComponent } from './list-department.component';
describe('ListDepartmentComponent', () => {
    let component;
    let fixture;
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ListDepartmentComponent]
        })
            .compileComponents();
        fixture = TestBed.createComponent(ListDepartmentComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
