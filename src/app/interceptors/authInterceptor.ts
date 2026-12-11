import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../environments/environment.development';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const token = localStorage.getItem('accessToken')

  const headers: Record<string, string> = {
    'X-STEP-KEY': environment.StepKey,
    Accept: 'text/plain',
  };

  if(token) {
    headers['Authorization'] = `Bearer ${token}`
  }

  const modifiedRequest = req.clone({
    setHeaders: headers,
  })


  return next(modifiedRequest);
};
