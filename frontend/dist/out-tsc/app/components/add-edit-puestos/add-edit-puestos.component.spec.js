import { TestBed } from '@angular/core/testing';
import { AddEditPuestosComponent } from './add-edit-puestos.component';
describe('AddEditPuestosComponent', () => {
    let component;
    let fixture;
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [AddEditPuestosComponent]
        })
            .compileComponents();
        fixture = TestBed.createComponent(AddEditPuestosComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
