'use client'

import { useState } from 'react'
import { ChevronLeft, ChevronRight, Search, Download } from 'lucide-react'

// Column definitions per proposition
interface ColumnGroup {
  parent: string
  columns: { key: string; label: string }[]
}

const PROPOSITION_1_COLUMNS: ColumnGroup[] = [
  {
    parent: 'Customer Information',
    columns: [
      { key: 'customerName', label: 'Customer Name / Company Name' },
      { key: 'businessOverview', label: 'Business Overview' },
      { key: 'industryVertical', label: 'Industry Vertical' },
      { key: 'coreProductFocus', label: 'Core Product / System Focus' },
      { key: 'totalRevenue', label: 'Total Annual Revenue (US$ Mn)' },
      { key: 'customerSize', label: 'Customer Size / Scale' },
    ],
  },
  {
    parent: 'Contact Details',
    columns: [
      { key: 'contactPerson', label: 'Key Contact Person' },
      { key: 'designation', label: 'Designation / Role' },
      { key: 'email', label: 'Email Address' },
      { key: 'phone', label: 'Phone / WhatsApp' },
      { key: 'linkedin', label: 'LinkedIn Profile' },
      { key: 'website', label: 'Website URL' },
    ],
  },
]

const PROPOSITION_2_COLUMNS: ColumnGroup[] = [
  ...PROPOSITION_1_COLUMNS,
  {
    parent: 'Engineering Outsourcing Drivers (Japan-Specific)',
    columns: [
      { key: 'outsourcingCriteria', label: 'Key Engineering Outsourcing Criteria' },
      { key: 'painPoints', label: 'Core Engineering Pain Points' },
      { key: 'embeddedVsMechanical', label: 'Embedded vs Mechanical Dependency (%)' },
      { key: 'outsourcingTriggers', label: 'Outsourcing Triggers' },
      { key: 'budgetOwnership', label: 'Engineering Budget Ownership' },
    ],
  },
  {
    parent: 'Outsourcing Behaviour Metrics',
    columns: [
      { key: 'procurementModel', label: 'Procurement Model' },
      { key: 'vendorCriteria', label: 'Vendor Selection Criteria' },
      { key: 'engagementModel', label: 'Preferred Engagement Model' },
      { key: 'outsourcingGeo', label: 'Preferred Outsourcing Geography' },
    ],
  },
]

const PROPOSITION_3_COLUMNS: ColumnGroup[] = [
  ...PROPOSITION_2_COLUMNS,
  {
    parent: 'Solution Requirements',
    columns: [
      { key: 'solutionType', label: 'Preferred Solution Type' },
      { key: 'deploymentModel', label: 'Preferred Deployment Model' },
      { key: 'performanceExpectations', label: 'Performance Expectations' },
    ],
  },
  {
    parent: 'CMI Insights',
    columns: [
      { key: 'benchmarkingSummary', label: 'Customer Benchmarking Summary' },
      { key: 'cmiComments', label: 'Additional Comments / Notes by CMI Team' },
    ],
  },
]

// Sample data rows (placeholder xx values as in the Excel)
function generateSampleRows(count: number, colCount: number): Record<string, string>[] {
  const rows: Record<string, string>[] = []
  for (let i = 1; i <= count; i++) {
    const row: Record<string, string> = {}
    row['sNo'] = String(i)
    row['customerName'] = `Customer ${i}`
    row['businessOverview'] = 'xx'
    row['industryVertical'] = 'xx'
    row['coreProductFocus'] = 'xx'
    row['totalRevenue'] = 'xx'
    row['customerSize'] = 'xx'
    row['contactPerson'] = 'xx'
    row['designation'] = 'xx'
    row['email'] = 'xx'
    row['phone'] = 'xx'
    row['linkedin'] = 'xx'
    row['website'] = 'xx'
    // Prop 2 additional
    row['outsourcingCriteria'] = 'xx'
    row['painPoints'] = 'xx'
    row['embeddedVsMechanical'] = 'xx'
    row['outsourcingTriggers'] = 'xx'
    row['budgetOwnership'] = 'xx'
    row['procurementModel'] = 'xx'
    row['vendorCriteria'] = 'xx'
    row['engagementModel'] = 'xx'
    row['outsourcingGeo'] = 'xx'
    // Prop 3 additional
    row['solutionType'] = 'xx'
    row['deploymentModel'] = 'xx'
    row['performanceExpectations'] = 'xx'
    row['benchmarkingSummary'] = 'xx'
    row['cmiComments'] = 'xx'
    rows.push(row)
  }
  return rows
}

const SAMPLE_DATA = generateSampleRows(15, 26)

interface PropositionTableProps {
  title: string
  subtitle: string
  columnGroups: ColumnGroup[]
  data: Record<string, string>[]
  accentColor: string
}

function PropositionTable({ title, subtitle, columnGroups, data, accentColor }: PropositionTableProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [sortColumn, setSortColumn] = useState<string | null>(null)
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc')
  const rowsPerPage = 10

  // All flat columns
  const allColumns = columnGroups.flatMap(g => g.columns)

  // Filter data
  const filteredData = data.filter(row =>
    searchTerm === '' ||
    Object.values(row).some(val =>
      val.toLowerCase().includes(searchTerm.toLowerCase())
    )
  )

  // Sort data
  const sortedData = [...filteredData].sort((a, b) => {
    if (!sortColumn) return 0
    const aVal = a[sortColumn] || ''
    const bVal = b[sortColumn] || ''
    const numA = parseFloat(aVal)
    const numB = parseFloat(bVal)
    if (!isNaN(numA) && !isNaN(numB)) {
      return sortDirection === 'asc' ? numA - numB : numB - numA
    }
    return sortDirection === 'asc'
      ? aVal.localeCompare(bVal)
      : bVal.localeCompare(aVal)
  })

  // Paginate
  const totalPages = Math.ceil(sortedData.length / rowsPerPage)
  const paginatedData = sortedData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  )

  const handleSort = (key: string) => {
    if (sortColumn === key) {
      setSortDirection(prev => (prev === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortColumn(key)
      setSortDirection('asc')
    }
  }

  // Compute column spans for parent headers
  const parentHeaders: { parent: string; colSpan: number; color: string }[] = []
  const groupColors = [
    'bg-blue-600', 'bg-teal-600', 'bg-purple-600',
    'bg-amber-600', 'bg-rose-600', 'bg-indigo-600',
  ]
  // Add S.No. parent header
  parentHeaders.push({ parent: 'S.No.', colSpan: 1, color: 'bg-gray-700' })
  columnGroups.forEach((group, idx) => {
    parentHeaders.push({
      parent: group.parent,
      colSpan: group.columns.length,
      color: groupColors[idx % groupColors.length],
    })
  })

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
      {/* Header */}
      <div
        className="px-5 py-4 border-b border-gray-200 rounded-t-lg"
        style={{ backgroundColor: accentColor }}
      >
        <h3 className="text-lg font-bold text-white">{title}</h3>
        <p className="text-sm text-white/80 mt-0.5">{subtitle}</p>
      </div>

      {/* Toolbar */}
      <div className="px-5 py-3 border-b border-gray-100 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search across all columns..."
            value={searchTerm}
            onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1) }}
            className="w-full pl-9 pr-3 py-2 text-sm border border-gray-300 rounded-md text-black placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <span className="text-xs text-gray-500">
          {filteredData.length} of {data.length} records
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          {/* Parent header row */}
          <thead>
            <tr>
              {parentHeaders.map((ph, idx) => (
                <th
                  key={idx}
                  colSpan={ph.colSpan}
                  className={`${ph.color} text-white text-xs font-semibold px-3 py-2 text-center border-r border-white/20 whitespace-nowrap`}
                >
                  {ph.parent}
                </th>
              ))}
            </tr>
            {/* Column header row */}
            <tr className="bg-gray-50">
              <th
                className="px-3 py-2 text-left text-xs font-semibold text-gray-700 border-b border-r border-gray-200 whitespace-nowrap cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('sNo')}
              >
                S.No.
                {sortColumn === 'sNo' && (sortDirection === 'asc' ? ' ↑' : ' ↓')}
              </th>
              {allColumns.map(col => (
                <th
                  key={col.key}
                  className="px-3 py-2 text-left text-xs font-semibold text-gray-700 border-b border-r border-gray-200 whitespace-nowrap cursor-pointer hover:bg-gray-100 min-w-[150px]"
                  onClick={() => handleSort(col.key)}
                >
                  {col.label}
                  {sortColumn === col.key && (sortDirection === 'asc' ? ' ↑' : ' ↓')}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td
                  colSpan={allColumns.length + 1}
                  className="px-5 py-8 text-center text-gray-500"
                >
                  No records found
                </td>
              </tr>
            ) : (
              paginatedData.map((row, idx) => (
                <tr
                  key={idx}
                  className={`${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'} hover:bg-blue-50 transition-colors`}
                >
                  <td className="px-3 py-2 text-gray-700 border-r border-gray-100 text-center font-medium">
                    {row.sNo}
                  </td>
                  {allColumns.map(col => (
                    <td
                      key={col.key}
                      className="px-3 py-2 text-gray-700 border-r border-gray-100 whitespace-nowrap max-w-[250px] truncate"
                      title={row[col.key] || ''}
                    >
                      {row[col.key] || '-'}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="px-5 py-3 border-t border-gray-200 flex items-center justify-between">
          <span className="text-xs text-gray-500">
            Page {currentPage} of {totalPages}
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded border border-gray-300 disabled:opacity-40 hover:bg-gray-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded border border-gray-300 disabled:opacity-40 hover:bg-gray-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function CustomerIntelligencePropositions() {
  const [activeProposition, setActiveProposition] = useState<1 | 2 | 3>(1)

  const propositions = [
    {
      id: 1 as const,
      label: 'Proposition 1 - Basic',
      shortLabel: 'Basic',
      subtitle: 'Customer directory with core business information and contact details',
      columns: PROPOSITION_1_COLUMNS,
      accentColor: '#2563eb',
    },
    {
      id: 2 as const,
      label: 'Proposition 2 - Advance',
      shortLabel: 'Advance',
      subtitle: 'Extended customer insights with outsourcing drivers and behaviour metrics',
      columns: PROPOSITION_2_COLUMNS,
      accentColor: '#0d9488',
    },
    {
      id: 3 as const,
      label: 'Proposition 3 - Premium',
      shortLabel: 'Premium',
      subtitle: 'Comprehensive customer intelligence with solution requirements and CMI insights',
      columns: PROPOSITION_3_COLUMNS,
      accentColor: '#7c3aed',
    },
  ]

  const activeProp = propositions.find(p => p.id === activeProposition)!

  return (
    <div className="space-y-4">
      {/* Title */}
      <div>
        <h2 className="text-xl font-bold text-gray-900">
          Customer Intelligence Database
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Japan Mechanical Engineering and Embedded Engineering Services Outsourcing Market
        </p>
      </div>

      {/* Proposition Tabs */}
      <div className="flex gap-2 border-b border-gray-200 pb-0">
        {propositions.map(prop => (
          <button
            key={prop.id}
            onClick={() => setActiveProposition(prop.id)}
            className={`
              px-4 py-2.5 text-sm font-medium rounded-t-lg border border-b-0 transition-all
              ${activeProposition === prop.id
                ? 'text-white border-gray-200 -mb-px'
                : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
              }
            `}
            style={
              activeProposition === prop.id
                ? { backgroundColor: prop.accentColor }
                : undefined
            }
          >
            {prop.label}
          </button>
        ))}
      </div>

      {/* Active Table */}
      <PropositionTable
        title={activeProp.label}
        subtitle={activeProp.subtitle}
        columnGroups={activeProp.columns}
        data={SAMPLE_DATA}
        accentColor={activeProp.accentColor}
      />
    </div>
  )
}
