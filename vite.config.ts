import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          about: path.resolve(__dirname, 'about.html'),
          contact: path.resolve(__dirname, 'contact.html'),
          programs: path.resolve(__dirname, 'programs.html'),
          volunteer: path.resolve(__dirname, 'volunteer.html'),
          gallery: path.resolve(__dirname, 'gallery.html'),
          support: path.resolve(__dirname, 'support.html'),
          privacyPolicy: path.resolve(__dirname, 'privacy-policy.html'),
          cookieGuidelines: path.resolve(__dirname, 'cookie-guidelines.html'),
          termsAndConditions: path.resolve(__dirname, 'terms-and-conditions.html'),
          childSafetyPolicy: path.resolve(__dirname, 'child-safety-policy.html'),
          adminLogin: path.resolve(__dirname, 'admin-login.html'),
          adminDashboard: path.resolve(__dirname, 'admin-dashboard.html'),
          youtube: path.resolve(__dirname, 'youtube.html'),
          sadakKinareWalaSchool: path.resolve(__dirname, 'sadak-kinare-wala-school.html'),
          sadakKinareWalaSchoolHindi: path.resolve(__dirname, 'sadak-kinare-wala-school-hindi.html'),
          notFound: path.resolve(__dirname, '404.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
