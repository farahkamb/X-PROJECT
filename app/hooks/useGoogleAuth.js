import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { makeRedirectUri } from 'expo-auth-session';
import { Platform } from 'react-native';

WebBrowser.maybeCompleteAuthSession();

const WEB_CLIENT_ID = '278498811535-td25gldbppf3l9btfjikfq2jej2u02hc.apps.googleusercontent.com';
const ANDROID_CLIENT_ID = '278498811535-63k23f0hgku73qn10r21bu4obgtm0188.apps.googleusercontent.com';
const IOS_CLIENT_ID = '278498811535-sp2ct1b43nn7ifkg2tvskkh73br269qq.apps.googleusercontent.com';

export const useGoogleAuth = () => {
  const redirectUri = makeRedirectUri({
    useProxy: true,
  });

  // 🔍 LOGS DÉTAILLÉS POUR DEBUG
  console.log('════════════════════════════════════════');
  console.log('🔍 DIAGNOSTIC OAUTH - ANDROID');
  console.log('════════════════════════════════════════');
  console.log('📱 Platform:', Platform.OS);
  console.log('🔗 Redirect URI:', redirectUri);
  console.log('🌐 WEB Client ID:', WEB_CLIENT_ID.substring(0, 40) + '...');
  console.log('🤖 Android Client ID:', ANDROID_CLIENT_ID.substring(0, 40) + '...');
  console.log('🍎 iOS Client ID:', IOS_CLIENT_ID.substring(0, 40) + '...');
  console.log('════════════════════════════════════════');

  // ✅ Configuration optimisée pour Android
  const config = {
    androidClientId: ANDROID_CLIENT_ID,
    iosClientId: IOS_CLIENT_ID,
    webClientId: WEB_CLIENT_ID,
    redirectUri: redirectUri,
  };

  const [request, response, promptAsync] = Google.useAuthRequest(config);

  // 🔍 LOG de la response en temps réel
  if (response) {
    console.log('════════════════════════════════════════');
    console.log('🔍 OAUTH RESPONSE REÇUE');
    console.log('════════════════════════════════════════');
    console.log('✅ Request ready:', !!request);
    console.log('📥 Response type:', response.type);
    
    if (response.type === 'success') {
      console.log('✅ SUCCESS! Token reçu');
      console.log('🔑 ID Token:', response.params?.id_token ? 'Present ✓' : 'Missing ✗');
    } else if (response.type === 'error') {
      console.log('❌ ERROR!');
      console.log('❌ Error code:', response.error?.code);
      console.log('❌ Error message:', response.error?.message);
      console.log('❌ Params:', JSON.stringify(response.params, null, 2));
    } else if (response.type === 'cancel') {
      console.log('⚠️ User cancelled');
    }
    console.log('════════════════════════════════════════');
  }

  return {
    request,
    response,
    promptAsync,
  };
};