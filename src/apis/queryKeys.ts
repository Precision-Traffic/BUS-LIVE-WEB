/**
 * React Query Keys
 * Bruno 폴더 구조를 기반으로 자동 생성됨
 */

export const QueryKeys = {
  admin: {
    folder: 'admin.folder' as const,
    getGpaList: 'admin.getGpaList' as const,
    getLanguageList: 'admin.getLanguageList' as const,
    verifyGpa: 'admin.verifyGpa' as const,
    verifyLanguage: 'admin.verifyLanguage' as const,
  },
  applications: {
    folder: 'applications.folder' as const,
    getCompetitors: 'applications.getCompetitors' as const,
    getMyCompetitors: 'applications.getMyCompetitors' as const,
    submit: 'applications.submit' as const,
  },
  auth: {
    appleAuth: 'auth.appleAuth' as const,
    emailLogin: 'auth.emailLogin' as const,
    emailVerify: 'auth.emailVerify' as const,
    folder: 'auth.folder' as const,
    kakaoAuth: 'auth.kakaoAuth' as const,
    logout: 'auth.logout' as const,
    refreshToken: 'auth.refreshToken' as const,
    signup: 'auth.signup' as const,
    withdraw: 'auth.withdraw' as const,
  },
  chat: {
    folder: 'chat.folder' as const,
    getMessages: 'chat.getMessages' as const,
    getPartner: 'chat.getPartner' as const,
    getRooms: 'chat.getRooms' as const,
    markRead: 'chat.markRead' as const,
  },
  collection.bru: {
    collection: 'collection.bru.collection' as const,
  },
  community: {
    folder: 'community.folder' as const,
    getDetail: 'community.getDetail' as const,
    getList: 'community.getList' as const,
    create: 'community.create' as const,
    delete: 'community.delete' as const,
    update: 'community.update' as const,
    like: 'community.like' as const,
    unlike: 'community.unlike' as const,
  },
  environments: {
    dev: 'environments.dev' as const,
    local: 'environments.local' as const,
  },
  grades: {
    folder: 'grades.folder' as const,
    getGpa: 'grades.getGpa' as const,
    getLanguage: 'grades.getLanguage' as const,
    registerGpa: 'grades.registerGpa' as const,
    registerLanguage: 'grades.registerLanguage' as const,
  },
  image-upload: {
    folder: 'image-upload.folder' as const,
    languageCertificate: 'image-upload.languageCertificate' as const,
    profileAfterSignup: 'image-upload.profileAfterSignup' as const,
    profileBeforeSignup: 'image-upload.profileBeforeSignup' as const,
    slackNotification: 'image-upload.slackNotification' as const,
    transcript: 'image-upload.transcript' as const,
  },
  kakao: {
    folder: 'kakao.folder' as const,
    getUserIds: 'kakao.getUserIds' as const,
    getUserInfo: 'kakao.getUserInfo' as const,
    unlink: 'kakao.unlink' as const,
  },
  mentors: {
    folder: 'mentors.folder' as const,
    apply: 'mentors.apply' as const,
    getMatchedMentors: 'mentors.getMatchedMentors' as const,
    getMyApplications: 'mentors.getMyApplications' as const,
    getDetail: 'mentors.getDetail' as const,
    getList: 'mentors.getList' as const,
    getProfile: 'mentors.getProfile' as const,
    getRequests: 'mentors.getRequests' as const,
    respondRequest: 'mentors.respondRequest' as const,
    updateProfile: 'mentors.updateProfile' as const,
  },
  mypage: {
    changePassword: 'mypage.changePassword' as const,
    folder: 'mypage.folder' as const,
    getProfile: 'mypage.getProfile' as const,
    updateProfile: 'mypage.updateProfile' as const,
  },
  newsletters: {
    create: 'newsletters.create' as const,
    delete: 'newsletters.delete' as const,
    folder: 'newsletters.folder' as const,
    getList: 'newsletters.getList' as const,
    like: 'newsletters.like' as const,
    unlike: 'newsletters.unlike' as const,
    update: 'newsletters.update' as const,
  },
  reports: {
    create: 'reports.create' as const,
    folder: 'reports.folder' as const,
  },
  universities: {
    folder: 'universities.folder' as const,
    getByRegion: 'universities.getByRegion' as const,
    getDetail: 'universities.getDetail' as const,
    recommend: 'universities.recommend' as const,
    searchFilter: 'universities.searchFilter' as const,
    searchText: 'universities.searchText' as const,
    wishlistAdd: 'universities.wishlistAdd' as const,
    wishlistCheck: 'universities.wishlistCheck' as const,
    wishlistDelete: 'universities.wishlistDelete' as const,
    wishlistGet: 'universities.wishlistGet' as const,
  },
  users: {
    blockUser: 'users.blockUser' as const,
    checkNickname: 'users.checkNickname' as const,
    folder: 'users.folder' as const,
    getBlockedList: 'users.getBlockedList' as const,
    unblockUser: 'users.unblockUser' as const,
  },
} as const;

export type QueryKey = typeof QueryKeys[keyof typeof QueryKeys];