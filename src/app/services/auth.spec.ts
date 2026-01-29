import { TestBed } from '@angular/core/testing';

import { AuthService } from './auth';

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return false if not loggedd in', () => {
    localStorage.removeItem('isLoggedIn');
    expect(service.isAuthenticated()).toBeFalse();
  });

  it('should return true if logged in', () => {
    localStorage.setItem('isLoggedIn', 'true');
    expect(service.isAuthenticated()).toBeTrue();
  });
});
