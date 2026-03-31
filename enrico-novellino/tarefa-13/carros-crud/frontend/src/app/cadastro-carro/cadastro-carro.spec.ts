import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CadastroCarrosComponent } from './cadastro-carro.component';

describe('CarroCadastro', () => {
  let component: CadastroCarrosComponent;
  let fixture: ComponentFixture<CadastroCarrosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CadastroCarrosComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CadastroCarrosComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
