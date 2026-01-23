import type { ThemeConfig } from 'antd';

export const theme: ThemeConfig = {
    token: {
        colorPrimary: '#70869D',
        colorSuccess: '#70869D', // Using brand color as 'success' for checked states/online
        colorError: '#EF4444',
        colorTextHeading: '#1A1A1A',
        colorText: '#374151',
        colorTextSecondary: '#6B7280',
        colorBgBase: '#FFFFFF',
        fontFamily: '"Outfit", sans-serif',
        borderRadius: 8,
    },
    components: {
        Button: {
            colorPrimary: '#70869D',
            algorithm: true, // Enable automatic derivative colors
        },
        Input: {
            colorPrimary: '#70869D',
        },
        Layout: {
            bodyBg: '#FFFFFF',
            siderBg: '#F9FAFB',
        },
    },
};
