import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Bloque2Page } from './bloque2.page';

describe('Bloque2Page', () => {
  let component: Bloque2Page;
  let fixture: ComponentFixture<Bloque2Page>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Bloque2Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
