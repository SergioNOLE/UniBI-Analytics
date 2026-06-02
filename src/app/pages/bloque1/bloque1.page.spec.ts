import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Bloque1Page } from './bloque1.page';

describe('Bloque1Page', () => {
  let component: Bloque1Page;
  let fixture: ComponentFixture<Bloque1Page>;

  beforeEach(() => {
    fixture = TestBed.createComponent(Bloque1Page);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
