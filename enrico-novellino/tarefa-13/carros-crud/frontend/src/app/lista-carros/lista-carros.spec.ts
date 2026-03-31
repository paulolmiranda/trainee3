import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaCarrosComponent } from './lista-carros.component';

describe('ListaCarros', () => {
  let component: ListaCarrosComponent;
  let fixture: ComponentFixture<ListaCarrosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaCarrosComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaCarrosComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
