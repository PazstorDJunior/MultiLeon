import { TestBed } from '@angular/core/testing';
import { AddEditUserComponent } from './add-edit-user.component';
describe('AddEditUserComponent', () => {
    let component;
    let fixture;
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [AddEditUserComponent]
        })
            .compileComponents();
        fixture = TestBed.createComponent(AddEditUserComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
