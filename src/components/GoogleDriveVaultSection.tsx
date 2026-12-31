import { useEffect, useState } from 'react';
import {
  FileText,
  Folder,
  HardDrive,
  RefreshCw,
  Search,
  Trash2,
  Upload,
  UserCheck,
} from 'lucide-react';
import firebaseConfig from '../../firebase-applet-config.json';

interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  webViewLink?: string;
  iconLink?: string;
  size?: string;
  modifiedTime?: string;
}

const SCOPES = 'https://www.googleapis.com/auth/drive https://www.googleapis.com/auth/drive.file';

export function GoogleDriveVaultSection({ embedded = false }: { embedded?: boolean }) {
  const [token, setToken] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [files, setFiles] = useState<DriveFile[]>([]);
  const [loadingFiles, setLoadingFiles] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    // Load Google Identity Services script
    if (!document.getElementById('gsi-script')) {
      const script = document.createElement('script');
      script.id = 'gsi-script';
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
    }
  }, []);

  const fetchDriveFiles = async (accessToken: string, q?: string) => {
    setLoadingFiles(true);
    setErrorMsg(null);
    try {
      const queryParam = q ? `&q=${encodeURIComponent(q)}` : '';
      const res = await fetch(
        `https://www.googleapis.com/drive/v3/files?pageSize=30&fields=files(id,name,mimeType,webViewLink,iconLink,size,modifiedTime)${queryParam}`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
        }
      );
      if (res.status === 401) {
        setToken(null);
        setUserEmail(null);
        return;
      }
      if (!res.ok) {
        throw new Error(`Google Drive API error (${res.status})`);
      }
      const data = await res.json();
      setFiles(data.files ?? []);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to load Google Drive files.');
    } finally {
      setLoadingFiles(false);
    }
  };

  const handleLogin = () => {
    setIsLoggingIn(true);
    setAuthNotice(null);
    try {
      // @ts-expect-error google GIS global
      const client = window.google?.accounts?.oauth2?.initTokenClient({
        client_id: firebaseConfig.oAuthClientId,
        scope: SCOPES,
        callback: async (response: { access_token?: string; error?: string }) => {
          setIsLoggingIn(false);
          if (response.error) {
            setAuthNotice(`Sign-in error: ${response.error}`);
            return;
          }
          if (response.access_token) {
            setToken(response.access_token);
            // Fetch user info profile
            try {
              const infoRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                headers: { Authorization: `Bearer ${response.access_token}` },
              });
              if (infoRes.ok) {
                const info = await infoRes.json();
                setUserEmail(info.email || 'Connected Google User');
              } else {
                setUserEmail('Connected Google User');
              }
            } catch {
              setUserEmail('Connected Google User');
            }
            fetchDriveFiles(response.access_token);
          }
        },
      });

      if (client) {
        client.requestAccessToken();
      } else {
        setIsLoggingIn(false);
        setAuthNotice('Google Identity Services client failed to load. Please try again.');
      }
    } catch (err: any) {
      setIsLoggingIn(false);
      setAuthNotice(err.message || 'Failed to initialize Google sign-in.');
    }
  };

  const handleLogout = () => {
    setToken(null);
    setUserEmail(null);
    setFiles([]);
  };

  const handleDeleteFile = async (fileId: string, fileName: string) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${fileName}" from Google Drive? This action cannot be undone.`
    );
    if (!confirmed || !token) return;

    try {
      const res = await fetch(`https://www.googleapis.com/drive/v3/files/${fileId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to delete file.');
      setFiles((prev) => prev.filter((f) => f.id !== fileId));
    } catch (err: any) {
      alert(err.message || 'Error deleting file.');
    }
  };

  const handleSimulatedUpload = async () => {
    if (!token) return;
    setUploading(true);
    try {
      const metadata = {
        name: `GIGWORK_Deliverable_${Date.now()}.txt`,
        mimeType: 'text/plain',
      };
      const form = new FormData();
      form.append(
        'metadata',
        new Blob([JSON.stringify(metadata)], { type: 'application/json' })
      );
      form.append(
        'file',
        new Blob(
          ['GIGWORK SITE Cloud Vault deliverable successfully synced via Google Drive API.'],
          { type: 'text/plain' }
        )
      );

      const res = await fetch(
        'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart',
        {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          body: form,
        }
      );
      if (!res.ok) throw new Error('Failed to upload file.');
      fetchDriveFiles(token);
    } catch (err: any) {
      alert(err.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  if (!token) {
    const signInCard = (
      <div
        className={`rounded-xl border border-[#DDE3E0] p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-6 ${
          embedded ? 'bg-white' : 'bg-[#F7F8F7]'
        }`}
      >
        <div className="w-14 h-14 rounded-full bg-[#E6F0EC] text-[#0D5C3E] flex items-center justify-center mx-auto">
          <HardDrive className="w-7 h-7" aria-hidden="true" />
        </div>

            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111916]">
                Google Drive Vault &amp; Asset Sync
              </h2>
              <p className="text-sm sm:text-base text-[#48544F] leading-relaxed">
                Connect your Google Drive account to browse deliverables, manage CVs and client assets,
                and sync project documents securely with permission.
              </p>
            </div>

            {authNotice && (
              <p className="text-xs font-medium text-[#B45309]" role="alert">
                {authNotice}
              </p>
            )}

            <div className="pt-2 flex justify-center">
              {/* Official Google Sign-In Button */}
              <button
                type="button"
                onClick={handleLogin}
                disabled={isLoggingIn}
                className="gsi-material-button inline-flex items-center justify-center h-12 px-6 rounded-md bg-white border border-[#DDE3E0] text-[#111916] text-sm font-medium hover:bg-[#F7F8F7] transition-colors shadow-sm cursor-pointer disabled:opacity-60"
              >
                <div className="gsi-material-button-icon mr-3 w-5 h-5 flex items-center justify-center">
                  <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-5 h-5">
                    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                  </svg>
                </div>
                <span>{isLoggingIn ? 'Connecting to Google Drive...' : 'Sign in with Google'}</span>
              </button>
            </div>

            <p className="text-xs text-[#66736D]">
              Secured with OAuth 2.0. We request access only to your Google Drive files with permission.
            </p>
      </div>
    );

    if (embedded) {
      return <div className="py-4">{signInCard}</div>;
    }

    return (
      <section id="drive-vault" className="py-20 sm:py-24 bg-white border-t border-[#DDE3E0] scroll-mt-16">
        <div className="max-w-[1000px] mx-auto px-5 sm:px-8">{signInCard}</div>
      </section>
    );
  }

  const connectedContent = (
    <div className="space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#DDE3E0]">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#0D5C3E]">
              <UserCheck className="w-4 h-4" />
              <span>Connected as {userEmail}</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#111916]">
              Google Drive Cloud Vault
            </h2>
            <p className="mt-1.5 text-sm text-[#48544F]">
              Browse, search, upload, and manage your project deliverables directly from Google Drive.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleSimulatedUpload}
              disabled={uploading}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors cursor-pointer disabled:opacity-60"
            >
              <Upload className="w-4 h-4" />
              {uploading ? 'Syncing...' : 'Upload Deliverable'}
            </button>
            <button
              type="button"
              onClick={() => token && fetchDriveFiles(token)}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-[#DDE3E0] bg-white text-sm font-medium text-[#111916] hover:bg-[#EFF2F0] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-[#DDE3E0] bg-white text-sm font-medium text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
            >
              Disconnect
            </button>
          </div>
        </div>

        {/* Search bar */}
        <div className="flex items-center gap-3 max-w-md">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#66736D] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && token) fetchDriveFiles(token, searchQuery);
              }}
              placeholder="Search files in Google Drive..."
              className="w-full h-10 pl-10 pr-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => token && fetchDriveFiles(token, searchQuery)}
            className="h-10 px-4 rounded-md bg-[#111916] text-white text-sm font-medium hover:bg-[#0D5C3E] transition-colors cursor-pointer"
          >
            Search
          </button>
        </div>

        {errorMsg && (
          <div className="rounded-md bg-[#FEF2F2] border border-[#F87171] p-4 text-sm text-[#B91C1C]">
            {errorMsg}
          </div>
        )}

        {/* Files Grid / List */}
        {loadingFiles ? (
          <div className="py-16 text-center">
            <div className="animate-spin w-8 h-8 border-2 border-[#0D5C3E] border-t-transparent rounded-full mx-auto" />
            <p className="mt-3 text-sm text-[#66736D]">Loading files from Google Drive...</p>
          </div>
        ) : files.length === 0 ? (
          <div className="rounded-lg border border-[#DDE3E0] bg-[#F7F8F7] p-12 text-center space-y-3">
            <Folder className="w-8 h-8 text-[#66736D] mx-auto" />
            <p className="text-base font-medium text-[#111916]">No files found in Google Drive</p>
            <p className="text-xs text-[#66736D]">Upload a deliverable or check your folder permissions.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {files.map((file) => {
              const isFolder = file.mimeType === 'application/vnd.google-apps.folder';
              return (
                <div
                  key={file.id}
                  className="rounded-lg border border-[#DDE3E0] bg-white p-5 flex flex-col justify-between gap-4 hover:border-[#0D5C3E]/50 transition-colors"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-md bg-[#E6F0EC] text-[#0D5C3E] flex items-center justify-center shrink-0">
                      {isFolder ? <Folder className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-sm font-semibold text-[#111916] truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-[#66736D] mt-0.5 truncate">
                        {isFolder ? 'Folder' : file.mimeType.split('.').pop()?.toUpperCase() || 'File'}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#EFF2F0] flex items-center justify-between gap-2">
                    {file.webViewLink ? (
                      <a
                        href={file.webViewLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-medium text-[#0D5C3E] hover:underline"
                      >
                        Open in Drive
                      </a>
                    ) : (
                      <span className="text-xs text-[#66736D]">Synced</span>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDeleteFile(file.id, file.name)}
                      className="inline-flex items-center gap-1 text-xs text-[#B91C1C] hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
  );

  if (embedded) {
    return (
      <div className="rounded-lg border border-[#DDE3E0] bg-white p-6 sm:p-8">
        {connectedContent}
      </div>
    );
  }

  return (
    <section id="drive-vault" className="py-20 sm:py-24 bg-white border-t border-[#DDE3E0] scroll-mt-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">{connectedContent}</div>
    </section>
  );
}
