import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Eye } from 'lucide-react';
import {
  ApplicationStatus,
  Vendor,
  VendorSummaryCounts,
} from '../../../types/operations';
import { vendorsService, VendorTab } from '../../../services/operations/vendorsService';
import { formatDateTime } from '../../../utils/format';
import { maskEmail, maskMobile } from '../../../utils/mask';
import {
  Button,
  Card,
  Column,
  DataTable,
  FilterBar,
  Pagination,
  SearchInput,
  useToastStore,
} from '../../../components/ui';
import { ApplicationStatusBadge, StoreStatusBadge } from './VendorStatusBadge';

export const VendorsListPage: React.FC = () => {
  const navigate = useNavigate();
  const pushToast = useToastStore((s) => s.push);
  const { cities, categories } = vendorsService.getFilterOptions();

  const [tab, setTab] = useState<VendorTab>('applications');
  const [search, setSearch] = useState('');
  const [applicationStatus, setApplicationStatus] = useState<ApplicationStatus | 'all'>('all');
  const [city, setCity] = useState('all');
  const [category, setCategory] = useState('all');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [sortBy, setSortBy] = useState<'businessName' | 'city' | 'category' | 'createdAt'>('createdAt');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);

  const [counts, setCounts] = useState<VendorSummaryCounts>({
    pendingReview: 0,
    needInformation: 0,
    active: 0,
    suspended: 0,
  });
  const [rows, setRows] = useState<Vendor[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const pageSize = 10;

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [summaryRes, listRes] = await Promise.all([
        vendorsService.getSummaryCounts(),
        vendorsService.list({
          tab,
          search,
          applicationStatus,
          city,
          category,
          fromDate,
          toDate,
          sortBy,
          sortDir,
          page,
          pageSize,
        }),
      ]);
      setCounts(summaryRes);
      setRows(listRes.items);
      setTotal(listRes.total);
      setTotalPages(listRes.totalPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load vendors.');
    } finally {
      setLoading(false);
    }
  }, [tab, search, applicationStatus, city, category, fromDate, toDate, sortBy, sortDir, page]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSort = (key: string) => {
    const typedKey = key as 'businessName' | 'city' | 'category' | 'createdAt';
    if (sortBy === typedKey) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(typedKey);
      setSortDir('asc');
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Business Name',
      'Owner Name',
      'Masked Email',
      'Masked Mobile',
      'Category',
      'City',
      'Application Status',
      'Store Status',
      'Applied On',
    ];
    const csvRows = rows.map((v) =>
      [
        v.id,
        `"${v.businessName}"`,
        `"${v.ownerName}"`,
        maskEmail(v.email),
        maskMobile(v.mobile),
        v.category,
        v.city,
        v.applicationStatus,
        v.status,
        v.createdAt,
      ].join(',')
    );
    const csv = [headers.join(','), ...csvRows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vendors-${tab}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('success', 'Vendors CSV exported (sensitive fields masked).');
  };

  const columns: Column<Vendor>[] = [
    {
      key: 'businessName',
      header: 'Vendor',
      sortable: true,
      render: (v) => (
        <div>
          <p className="font-medium text-primary">{v.businessName}</p>
          <p className="text-xs text-secondary">{v.ownerName}</p>
        </div>
      ),
    },
    { key: 'category', header: 'Category', sortable: true, render: (v) => v.category },
    { key: 'city', header: 'City', sortable: true, render: (v) => v.city },
    {
      key: 'applicationStatus',
      header: 'Application Status',
      render: (v) => <ApplicationStatusBadge status={v.applicationStatus} />,
    },
    {
      key: 'status',
      header: 'Store Status',
      render: (v) => <StoreStatusBadge status={v.status} />,
    },
    {
      key: 'createdAt',
      header: 'Applied On',
      sortable: true,
      render: (v) => (
        <span className="text-secondary">{formatDateTime(v.createdAt)}</span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (v) => (
        <Button
          size="sm"
          variant="outline"
          onClick={() => navigate(`/admin/vendors/${v.id}`)}
        >
          <Eye className="h-3.5 w-3.5" />
          View
        </Button>
      ),
    },
  ];

  const tabs: Array<{ key: VendorTab; label: string }> = [
    { key: 'applications', label: 'Applications' },
    { key: 'active', label: 'Active Vendors' },
    { key: 'suspended', label: 'Suspended' },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-primary">Vendors</h2>
          <p className="mt-0.5 text-sm text-secondary">
            Review vendor applications, verify documents, and manage active stores.
          </p>
        </div>
        <Button variant="outline" onClick={handleExportCsv} disabled={rows.length === 0}>
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* Stat strip */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card className="p-4">
          <p className="text-xs font-medium uppercase text-secondary">Pending Review</p>
          <p className="mt-1 text-2xl font-bold text-primary">{counts.pendingReview}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs font-medium uppercase text-secondary">Need Information</p>
          <p className="mt-1 text-2xl font-bold text-primary">{counts.needInformation}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs font-medium uppercase text-secondary">Active</p>
          <p className="mt-1 text-2xl font-bold text-primary">{counts.active}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs font-medium uppercase text-secondary">Suspended</p>
          <p className="mt-1 text-2xl font-bold text-primary">{counts.suspended}</p>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-slate-200">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            onClick={() => {
              setTab(t.key);
              setPage(1);
            }}
            className={`border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
              tab === t.key
                ? 'border-primary text-primary'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <FilterBar>
        <SearchInput
          value={search}
          onChange={(v) => {
            setSearch(v);
            setPage(1);
          }}
          placeholder="Search vendor, owner, email, mobile..."
          className="w-full sm:w-64"
        />

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={applicationStatus}
            onChange={(e) => {
              setApplicationStatus(e.target.value as ApplicationStatus | 'all');
              setPage(1);
            }}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-primary focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
          >
            <option value="all">All App Statuses</option>
            <option value="Pending Review">Pending Review</option>
            <option value="Need Information">Need Information</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>

          <select
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-primary focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
          >
            <option value="all">All Cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-primary focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            type="date"
            aria-label="From date"
            value={fromDate}
            onChange={(e) => {
              setFromDate(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-primary focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
          />
          <input
            type="date"
            aria-label="To date"
            value={toDate}
            onChange={(e) => {
              setToDate(e.target.value);
              setPage(1);
            }}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-primary focus:border-secondary focus:outline-none focus:ring-2 focus:ring-secondary/20"
          />
        </div>
      </FilterBar>

      {error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700">
          <p>{error}</p>
          <Button size="sm" variant="outline" className="mt-3" onClick={loadData}>
            Retry
          </Button>
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={rows}
          rowKey={(v) => v.id}
          loading={loading}
          emptyTitle="No vendors found"
          emptyDescription="Try adjusting your search or filter criteria."
          sortBy={sortBy}
          sortDir={sortDir}
          onSort={handleSort}
          footer={
            <Pagination
              page={page}
              totalPages={totalPages}
              totalItems={total}
              pageSize={pageSize}
              onPageChange={setPage}
            />
          }
        />
      )}
    </div>
  );
};
