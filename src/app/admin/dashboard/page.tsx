'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Announcement, AnnouncementCategory } from '@/types/announcement';
import { CATEGORY_LABELS } from '@/types/announcement';
import {
  adminBadgeCategory,
  adminBtnDanger,
  adminBtnDangerBorder,
  adminBtnGhost,
  adminBtnLink,
  adminBtnPrimary,
  adminBtnPrimaryLg,
  adminBtnSecondary,
  adminCardPad,
  adminColumnPanel,
  adminColumnTitle,
  adminDivider,
  adminEmpty,
  adminEmptyPad,
  adminField,
  adminFieldDisabled,
  adminHeader,
  adminLabel,
  adminLabelMuted,
  adminLink,
  adminListItem,
  adminListItemActive,
  adminListPanel,
  adminLoading,
  adminMetaBox,
  adminMetaValue,
  adminSectionTitle,
  adminShell,
  adminSubtitle,
  adminTabActive,
  adminTabBar,
  adminTabInactive,
  adminTableWrap,
  adminTdMeta,
  adminTdMuted,
  adminTdTitle,
  adminThead,
  adminTitle,
  adminTr,
  adminTbody,
  adminTh,
} from '../adminUi';

type Tab = 'posts' | 'inquiries';

type Inquiry = {
  id: string;
  service: string;
  org_name: string;
  contact_name: string;
  position?: string | null;
  phone: string;
  email: string;
  inquiry: string;
  status: 'pending' | 'in_progress' | 'completed' | 'archived';
  created_at: string;
  updated_at: string;
};

const STATUS_LABELS: Record<string, { ko: string; color: string }> = {
  pending: {
    ko: '대기',
    color: 'bg-amber-500/15 text-amber-300 border border-amber-500/25',
  },
  in_progress: {
    ko: '진행중',
    color: 'bg-teal-500/15 text-teal-300 border border-teal-500/25',
  },
  completed: {
    ko: '완료',
    color: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/25',
  },
  archived: {
    ko: '보관',
    color: 'bg-slate-500/15 text-slate-400 border border-slate-500/25',
  },
};

export default function AdminDashboardPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>('posts');
  const [posts, setPosts] = useState<Announcement[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [showEditor, setShowEditor] = useState(false);
  const [editingPost, setEditingPost] = useState<Announcement | null>(null);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const router = useRouter();

  // Check authentication
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch('/api/admin/verify', { credentials: 'same-origin' });
        if (res.ok) {
          setAuthenticated(true);
          loadPosts();
          loadInquiries();
        } else {
          router.push('/admin/login');
        }
      } catch (error) {
        console.error('Auth check failed:', error);
        router.push('/admin/login');
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, [router]);

  const loadPosts = async () => {
    try {
      const res = await fetch('/api/admin/posts');
      const data = await res.json();
      setPosts(data.posts || []);
    } catch (error) {
      console.error('Failed to load posts:', error);
    }
  };

  const loadInquiries = async () => {
    try {
      const res = await fetch('/api/admin/inquiries');
      const data = await res.json();
      setInquiries(data.inquiries || []);
    } catch (error) {
      console.error('Failed to load inquiries:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      router.push('/admin/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('정말 삭제하시겠습니까?')) return;

    try {
      const res = await fetch(`/api/admin/posts?id=${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        loadPosts();
      } else {
        alert('삭제에 실패했습니다.');
      }
    } catch (error) {
      console.error('Delete failed:', error);
      alert('삭제 중 오류가 발생했습니다.');
    }
  };

  const handleEdit = (post: Announcement) => {
    setEditingPost(post);
    setShowEditor(true);
  };

  const handleNewPost = () => {
    setEditingPost(null);
    setShowEditor(true);
  };

  const handleDeleteInquiry = async (id: string) => {
    if (
      !confirm(
        '해당 문의 내역을 삭제하시겠습니까? 삭제된 데이터는 복구할 수 없습니다.',
      )
    ) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        setInquiries((prev) => prev.filter((i) => i.id !== id));
        setSelectedInquiry(null);
      } else {
        alert('문의 삭제에 실패했습니다.');
      }
    } catch (error) {
      console.error('Inquiry delete failed:', error);
      alert('문의 삭제 중 오류가 발생했습니다.');
    }
  };

  const handleUpdateInquiryStatus = async (id: string, status: string) => {
    try {
      const res = await fetch('/api/admin/inquiries', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });

      if (res.ok) {
        loadInquiries();
        if (selectedInquiry?.id === id) {
          setSelectedInquiry({ ...selectedInquiry, status: status as any });
        }
      } else {
        alert('상태 변경에 실패했습니다.');
      }
    } catch (error) {
      console.error('Status update failed:', error);
      alert('상태 변경 중 오류가 발생했습니다.');
    }
  };

  if (loading) {
    return (
      <div className={`${adminShell} flex items-center justify-center`}>
        <div className={adminLoading}>로딩 중...</div>
      </div>
    );
  }

  if (!authenticated) {
    return null;
  }

  const pendingCount = inquiries.filter(i => i.status === 'pending').length;

  return (
    <div className={adminShell}>
      {/* Header */}
      <header className={adminHeader}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className={adminTitle}>Wald Lab 관리자</h1>
            <p className={adminSubtitle}>게시판 관리 및 문의사항 확인</p>
          </div>
          <button type="button" onClick={handleLogout} className={adminBtnGhost}>
            로그아웃
          </button>
        </div>

        {/* Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={adminTabBar}>
            <button
              type="button"
              onClick={() => setActiveTab('posts')}
              className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === 'posts' ? adminTabActive : adminTabInactive
              }`}
            >
              게시판 관리 ({posts.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('inquiries')}
              className={`pb-4 px-1 border-b-2 font-medium text-sm transition-colors relative ${
                activeTab === 'inquiries' ? adminTabActive : adminTabInactive
              }`}
            >
              문의사항 ({inquiries.length})
              {pendingCount > 0 && (
                <span className="ml-2 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500/90 rounded-full">
                  {pendingCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'posts' ? (
          showEditor ? (
            <PostEditor
              post={editingPost}
              onSave={() => {
                setShowEditor(false);
                setEditingPost(null);
                loadPosts();
              }}
              onCancel={() => {
                setShowEditor(false);
                setEditingPost(null);
              }}
            />
          ) : (
            <PostsTab
              posts={posts}
              onNewPost={handleNewPost}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )
        ) : (
          <InquiriesTab
            inquiries={inquiries}
            selectedInquiry={selectedInquiry}
            onSelect={setSelectedInquiry}
            onUpdateStatus={handleUpdateInquiryStatus}
            onDelete={handleDeleteInquiry}
          />
        )}
      </main>
    </div>
  );
}

// Posts Tab Component
function PostsTab({
  posts,
  onNewPost,
  onEdit,
  onDelete,
}: {
  posts: Announcement[];
  onNewPost: () => void;
  onEdit: (post: Announcement) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h2 className={adminSectionTitle}>전체 게시글 ({posts.length})</h2>
        <button type="button" onClick={onNewPost} className={adminBtnPrimary}>
          + 새 게시글
        </button>
      </div>

      <div className={adminTableWrap}>
        <table className="min-w-full">
          <thead className={adminThead}>
            <tr>
              <th className={adminTh}>제목</th>
              <th className={adminTh}>카테고리</th>
              <th className={adminTh}>날짜</th>
              <th className={`${adminTh} text-right`}>작업</th>
            </tr>
          </thead>
          <tbody className={adminTbody}>
            {posts.map((post) => (
              <tr key={post.id} className={adminTr}>
                <td className="px-6 py-4">
                  <div className={adminTdTitle}>{post.title.ko}</div>
                  <div className={`${adminTdMuted} line-clamp-1`}>{post.excerpt.ko}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={adminBadgeCategory}>
                    {CATEGORY_LABELS[post.category]?.ko || post.tag.ko}
                  </span>
                </td>
                <td className={`px-6 py-4 whitespace-nowrap ${adminTdMeta}`}>
                  {new Date(post.date).toLocaleDateString('ko-KR')}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                  <button type="button" onClick={() => onEdit(post)} className={adminBtnLink}>
                    수정
                  </button>
                  <button type="button" onClick={() => onDelete(post.id)} className={adminBtnDanger}>
                    삭제
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {posts.length === 0 && (
          <div className={adminEmpty}>게시글이 없습니다. 새 게시글을 작성해보세요.</div>
        )}
      </div>
    </>
  );
}

// Inquiries Tab Component
function InquiriesTab({
  inquiries,
  selectedInquiry,
  onSelect,
  onUpdateStatus,
  onDelete,
}: {
  inquiries: Inquiry[];
  selectedInquiry: Inquiry | null;
  onSelect: (inquiry: Inquiry | null) => void;
  onUpdateStatus: (id: string, status: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Inquiry List */}
      <div className="lg:col-span-1">
        <h2 className={`${adminSectionTitle} mb-4`}>
          문의 목록 ({inquiries.length})
        </h2>
        <div className={adminListPanel}>
          {inquiries.map((inquiry) => (
            <button
              key={inquiry.id}
              type="button"
              onClick={() => onSelect(inquiry)}
              className={`${adminListItem} ${
                selectedInquiry?.id === inquiry.id ? adminListItemActive : ''
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className={`${adminTdTitle} truncate flex-1`}>{inquiry.org_name}</div>
                <span
                  className={`ml-2 px-2 py-1 text-xs font-medium rounded ${
                    STATUS_LABELS[inquiry.status]?.color
                  }`}
                >
                  {STATUS_LABELS[inquiry.status]?.ko}
                </span>
              </div>
              <div className={`text-sm text-slate-300 mb-1`}>{inquiry.contact_name}</div>
              <div className="text-xs text-slate-500">
                {new Date(inquiry.created_at).toLocaleString('ko-KR')}
              </div>
            </button>
          ))}

          {inquiries.length === 0 && <div className={adminEmptyPad}>문의사항이 없습니다.</div>}
        </div>
      </div>

      {/* Inquiry Detail */}
      <div className="lg:col-span-2">
        {selectedInquiry ? (
          <div className={adminCardPad}>
            <div className="flex items-start justify-between mb-6">
              <h2 className={adminSectionTitle}>문의 상세</h2>
              <button
                type="button"
                onClick={() => onSelect(null)}
                className="text-slate-500 hover:text-slate-300 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              {/* Status Selector */}
              <div>
                <label className={adminLabel}>처리 상태</label>
                <select
                  value={selectedInquiry.status}
                  onChange={(e) => onUpdateStatus(selectedInquiry.id, e.target.value)}
                  className={adminField}
                >
                  <option value="pending">대기</option>
                  <option value="in_progress">진행중</option>
                  <option value="completed">완료</option>
                  <option value="archived">보관</option>
                </select>
              </div>

              <div className={`${adminDivider} pt-4 space-y-3`}>
                <div>
                  <span className={adminLabelMuted}>서비스</span>
                  <p className={adminMetaValue}>{selectedInquiry.service}</p>
                </div>
                <div>
                  <span className={adminLabelMuted}>기관/회사명</span>
                  <p className={adminMetaValue}>{selectedInquiry.org_name}</p>
                </div>
                <div>
                  <span className={adminLabelMuted}>담당자명</span>
                  <p className={adminMetaValue}>{selectedInquiry.contact_name}</p>
                </div>
                <div>
                  <span className={adminLabelMuted}>직책 / 부서</span>
                  <p className={adminMetaValue}>
                    {selectedInquiry.position?.trim() ? selectedInquiry.position : "—"}
                  </p>
                </div>
                <div>
                  <span className={adminLabelMuted}>연락처</span>
                  <p className={adminMetaValue}>
                    <a href={`tel:${selectedInquiry.phone}`} className={adminLink}>
                      {selectedInquiry.phone}
                    </a>
                  </p>
                </div>
                <div>
                  <span className={adminLabelMuted}>이메일</span>
                  <p className={adminMetaValue}>
                    <a href={`mailto:${selectedInquiry.email}`} className={adminLink}>
                      {selectedInquiry.email}
                    </a>
                  </p>
                </div>
                <div>
                  <span className={adminLabelMuted}>상세 문의 내용</span>
                  <p className={adminMetaBox}>{selectedInquiry.inquiry}</p>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div>
                    <span className={adminLabelMuted}>접수일시</span>
                    <p className={`mt-1 text-sm ${adminMetaValue}`}>
                      {new Date(selectedInquiry.created_at).toLocaleString('ko-KR')}
                    </p>
                  </div>
                  <div>
                    <span className={adminLabelMuted}>수정일시</span>
                    <p className={`mt-1 text-sm ${adminMetaValue}`}>
                      {new Date(selectedInquiry.updated_at).toLocaleString('ko-KR')}
                    </p>
                  </div>
                </div>
              </div>

              <div className={`${adminDivider} pt-6 mt-2 flex justify-end`}>
                <button
                  type="button"
                  onClick={() => onDelete(selectedInquiry.id)}
                  className={adminBtnDangerBorder}
                >
                  문의 삭제
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className={`${adminCardPad} py-12 text-center text-slate-500`}>
            문의를 선택하면 상세 내용을 확인할 수 있습니다.
          </div>
        )}
      </div>
    </div>
  );
}

// Post Editor Component (기존과 동일)
function PostEditor({
  post,
  onSave,
  onCancel,
}: {
  post: Announcement | null;
  onSave: () => void;
  onCancel: () => void;
}) {
  const [formData, setFormData] = useState<Partial<Announcement>>(
    post || {
      id: '',
      date: new Date().toISOString().split('T')[0],
      category: 'notice',
      tag: { ko: '공지', en: 'Notice' },
      title: { ko: '', en: '' },
      excerpt: { ko: '', en: '' },
      body: { ko: '', en: '' },
    }
  );
  const [saving, setSaving] = useState(false);

  const handleCategoryChange = (category: AnnouncementCategory) => {
    const labels = CATEGORY_LABELS[category];
    setFormData({
      ...formData,
      category,
      tag: labels,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const method = post ? 'PUT' : 'POST';
      const res = await fetch('/api/admin/posts', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert('저장되었습니다.');
        onSave();
      } else {
        alert('저장에 실패했습니다.');
      }
    } catch (error) {
      console.error('Save failed:', error);
      alert('저장 중 오류가 발생했습니다.');
    } finally {
      setSaving(false);
    }
  };

  const fieldClass = adminField;
  const labelClass = adminLabel;

  return (
    <div className={adminCardPad}>
      <h2 className={`${adminSectionTitle} mb-6`}>
        {post ? '게시글 수정' : '새 게시글 작성'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Meta: category, date, ID — one row on md+ */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={labelClass}>카테고리</label>
            <select
              value={formData.category}
              onChange={(e) =>
                handleCategoryChange(e.target.value as AnnouncementCategory)
              }
              className={fieldClass}
              required
            >
              <option value="update">업데이트</option>
              <option value="tech-news">기술소식</option>
              <option value="insight">인사이트</option>
              <option value="notice">공지</option>
              <option value="ip">지적재산권</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>날짜</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className={fieldClass}
              required
            />
          </div>

          <div>
            {post ? (
              <>
                <label className={labelClass}>ID (수정 불가)</label>
                <input
                  type="text"
                  value={formData.id}
                  disabled
                  className={`${fieldClass} ${adminFieldDisabled}`}
                />
              </>
            ) : (
              <>
                <label className={labelClass}>ID (선택, 비우면 자동 생성)</label>
                <input
                  type="text"
                  value={formData.id}
                  onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                  placeholder="예: new-service-2026"
                  className={fieldClass}
                />
              </>
            )}
          </div>
        </div>

        {/* Split pane: KO | EN */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Korean column */}
          <div className={`flex flex-col gap-4 min-h-0 ${adminColumnPanel}`}>
            <h3 className={adminColumnTitle}>🇰🇷 한국어</h3>

            <div>
              <label className={labelClass}>제목</label>
              <input
                type="text"
                value={formData.title?.ko}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: { ...formData.title!, ko: e.target.value },
                  })
                }
                className={fieldClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>요약</label>
              <textarea
                value={formData.excerpt?.ko}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    excerpt: { ...formData.excerpt!, ko: e.target.value },
                  })
                }
                rows={3}
                className={`${fieldClass} resize-y`}
                required
              />
            </div>

            <div className="flex flex-col flex-1 min-h-[280px]">
              <label className={labelClass}>본문</label>
              <textarea
                value={formData.body?.ko}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    body: { ...formData.body!, ko: e.target.value },
                  })
                }
                rows={12}
                className={`${fieldClass} flex-1 min-h-[280px] resize-y`}
                required
              />
            </div>
          </div>

          {/* English column */}
          <div className={`flex flex-col gap-4 min-h-0 ${adminColumnPanel}`}>
            <h3 className={adminColumnTitle}>EN English</h3>

            <div>
              <label className={labelClass}>Title</label>
              <input
                type="text"
                value={formData.title?.en}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    title: { ...formData.title!, en: e.target.value },
                  })
                }
                className={fieldClass}
                required
              />
            </div>

            <div>
              <label className={labelClass}>Summary</label>
              <textarea
                value={formData.excerpt?.en}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    excerpt: { ...formData.excerpt!, en: e.target.value },
                  })
                }
                rows={3}
                className={`${fieldClass} resize-y`}
                required
              />
            </div>

            <div className="flex flex-col flex-1 min-h-[280px]">
              <label className={labelClass}>Content</label>
              <textarea
                value={formData.body?.en}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    body: { ...formData.body!, en: e.target.value },
                  })
                }
                rows={12}
                className={`${fieldClass} flex-1 min-h-[280px] resize-y`}
                required
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className={`flex flex-wrap justify-end gap-3 pt-6 ${adminDivider}`}>
          <button type="button" onClick={onCancel} className={adminBtnSecondary}>
            취소
          </button>
          <button type="submit" disabled={saving} className={adminBtnPrimaryLg}>
            {saving ? '저장 중...' : '저장'}
          </button>
        </div>
      </form>
    </div>
  );
}
