import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenucubosComponent } from './menucubos.component';

describe('MenucubosComponent', () => {
  let component: MenucubosComponent;
  let fixture: ComponentFixture<MenucubosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MenucubosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MenucubosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
