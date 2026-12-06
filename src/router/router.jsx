import { createBrowserRouter } from 'react-router';

import { lazyWithProgress } from '../components/layouts/lazyWithProgress';
import RootLayout from '../components/layouts/RootLayout';

const About = lazyWithProgress(() => import('../pages/about'));
const Archive = lazyWithProgress(() => import('../pages/archive'));
const ArchiveArticles = lazyWithProgress(
  () => import('../pages/archive-articles'),
);
const ArchiveOnline = lazyWithProgress(() => import('../pages/archiveOnline'));
const Collab = lazyWithProgress(() => import('../pages/collab'));
const Contact = lazyWithProgress(() => import('../pages/contact'));
const DetailCourse = lazyWithProgress(() => import('../pages/detail'));
const ArticlePage = lazyWithProgress(() => import('../pages/detail-article'));
const ForgotPasswordPage = lazyWithProgress(
  () => import('../pages/forgot-password'),
);
const HomePage = lazyWithProgress(() => import('../pages/homepage'));
const LoginPage = lazyWithProgress(() => import('../pages/login'));
const NotFound = lazyWithProgress(() => import('../pages/not-found/NotFound'));

const PanelLayout = lazyWithProgress(() => import('../pages/panel'));
const PanelDashboard = lazyWithProgress(
  () => import('../pages/panel/dashboard'),
);
const PanelCertificates = lazyWithProgress(
  () => import('../pages/panel/myCertificates'),
);
const PanelCourses = lazyWithProgress(() => import('../pages/panel/myCourses'));
const PanelProfile = lazyWithProgress(() => import('../pages/panel/profile'));

const PanelProfileInfo = lazyWithProgress(
  () => import('../pages/panel/profile/PanelProfileInfo'),
);

const PanelProfileNotification = lazyWithProgress(
  () => import('../pages/panel/profile/PanelProfileNotification'),
);

const PanelProfileSecurity = lazyWithProgress(
  () => import('../pages/panel/profile/PanelProfileSecurity'),
);

const PanelSupport = lazyWithProgress(() => import('../pages/panel/support'));

const PanelAdminLayout = lazyWithProgress(() => import('../pages/panel-admin'));
const PanelAdminArticles = lazyWithProgress(
  () => import('../pages/panel-admin/articles'),
);

const PanelAdminArticleEdit = lazyWithProgress(
  () => import('../pages/panel-admin/articles/edit'),
);

const PanelAdminArticleCreate = lazyWithProgress(
  () => import('../pages/panel-admin/articles/new'),
);

const PanelAdminCourses = lazyWithProgress(
  () => import('../pages/panel-admin/courses'),
);

const PanelAdminCourseEdit = lazyWithProgress(
  () => import('../pages/panel-admin/courses/edit'),
);
const PanelAdminCourseStudents = lazyWithProgress(
  () => import('../pages/panel-admin/courses/students/index'),
);

const PanelAdminCertificate = lazyWithProgress(
  () => import('../pages/panel-admin/courses/certificate'),
);
const PanelAdminCourseCreate = lazyWithProgress(
  () => import('../pages/panel-admin/courses/new'),
);

const PanelAdminDashboard = lazyWithProgress(
  () => import('../pages/panel-admin/dashboard'),
);

const PanelAdminFinance = lazyWithProgress(
  () => import('../pages/panel-admin/finance'),
);

const PanelAdminDiscountCreate = lazyWithProgress(
  () => import('../pages/panel-admin/finance/discount'),
);

const PanelAdminSupport = lazyWithProgress(
  () => import('../pages/panel-admin/support'),
);

const PanelAdminTicketDetail = lazyWithProgress(
  () => import('../pages/panel-admin/support/chat'),
);

const PanelAdminUsers = lazyWithProgress(
  () => import('../pages/panel-admin/users'),
);

const PanelAdminUserEdit = lazyWithProgress(
  () => import('../pages/panel-admin/users/edit'),
);

const RegisterPage = lazyWithProgress(() => import('../pages/signup'));

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        children: [
          { index: true, element: <HomePage /> },

          { path: 'course/:slug', element: <DetailCourse /> },
          { path: 'article/:slug', element: <ArticlePage /> },

          { path: 'login', element: <LoginPage /> },
          { path: 'register', element: <RegisterPage /> },
          { path: 'forgot-password', element: <ForgotPasswordPage /> },

          { path: 'about', element: <About /> },
          { path: 'contact', element: <Contact /> },
          { path: 'collab', element: <Collab /> },

          { path: 'archive', element: <Archive /> },
          { path: 'articles', element: <ArchiveArticles /> },
          { path: 'archive-online', element: <ArchiveOnline /> },

          {
            path: 'panel',
            element: <PanelLayout />,
            children: [
              { index: true, element: <PanelDashboard /> },
              { path: 'courses', element: <PanelCourses /> },
              { path: 'certificates', element: <PanelCertificates /> },
              { path: 'support', element: <PanelSupport /> },

              {
                path: 'profile',
                element: <PanelProfile />,
                children: [
                  { index: true, element: <PanelProfileInfo /> },
                  { path: 'security', element: <PanelProfileSecurity /> },
                  {
                    path: 'notification',
                    element: <PanelProfileNotification />,
                  },
                ],
              },
            ],
          },

          {
            path: 'panel-admin',
            element: <PanelAdminLayout />,
            children: [
              { index: true, element: <PanelAdminDashboard /> },
              { path: 'users', element: <PanelAdminUsers /> },
              { path: 'editUser', element: <PanelAdminUserEdit /> },
              { path: 'support', element: <PanelAdminSupport /> },
              { path: 'finance', element: <PanelAdminFinance /> },
              { path: 'courses', element: <PanelAdminCourses /> },
              {
                path: 'courses/:courseId/students',
                element: <PanelAdminCourseStudents />,
              },

              {
                path: 'courses/:courseId/students/:studentId/certificate',
                element: <PanelAdminCertificate />,
              },
              { path: 'newCourse', element: <PanelAdminCourseCreate /> },
              { path: 'editCourse', element: <PanelAdminCourseEdit /> },
              { path: 'articles', element: <PanelAdminArticles /> },
              { path: 'newArticles', element: <PanelAdminArticleCreate /> },
              { path: 'newDiscount', element: <PanelAdminDiscountCreate /> },
              { path: 'editArticle', element: <PanelAdminArticleEdit /> },
              { path: 'ticket', element: <PanelAdminTicketDetail /> },
            ],
          },

          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
]);

export default router;
