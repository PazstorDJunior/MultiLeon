import { TestBed } from '@angular/core/testing';
import { ListPuestosComponent } from './list-puestos.component';
describe('ListPuestosComponent', () => {
    let component;
    let fixture;
    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ListPuestosComponent]
        })
            .compileComponents();
        fixture = TestBed.createComponent(ListPuestosComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });
    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
