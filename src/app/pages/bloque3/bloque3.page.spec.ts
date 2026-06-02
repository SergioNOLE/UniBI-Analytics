import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Bloque3Page } from './bloque3.page';

describe('Bloque3Page', () => {
  let component: Bloque3Page;
  let fixture: ComponentFixture<Bloque3Page>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Bloque3Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
