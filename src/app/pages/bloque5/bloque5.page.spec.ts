import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Bloque5Page } from './bloque5.page';

describe('Bloque5Page', () => {
  let component: Bloque5Page;
  let fixture: ComponentFixture<Bloque5Page>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Bloque5Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
