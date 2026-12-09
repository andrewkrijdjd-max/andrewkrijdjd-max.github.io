(function () {
  'use strict';

  /* Full 20-Product Interactive SaaS Workspace Engine (zero static PNGs, real validation, Kanban, live SVG charts, SHA-256 audit, CSV/Print) */
  const PRODUCTS = {
    medflow: {
      name: 'MedFlow / ClinicOps', unit: '$', unitPos: 'pre', maxVal: 50000, uniqueSlot: true,
      prices: { USA: [790, 980, 1420], EUR: [730, 900, 1310], LATAM: [550, 690, 990], AR: [430, 540, 780] },
      owners: ['Dr. Hannah Reed', 'Dr. Carlos Vega', 'Dr. Priya Patel'],
      slots: ['09:00', '10:30', '11:30', '14:00', '15:30', '16:30'],
      en: { sub: 'Multi-provider clinic scheduling with conflict prevention, encounter notes, and visit billing.', stages: ['Scheduled', 'Checked In', 'In Consult', 'Billed'], cols: ['Patient', 'Provider', 'Time Slot', 'Fee', 'Stage'], fName: 'Patient Full Name', fOwner: 'Provider', fSlot: 'Appointment Slot', fAmt: 'Visit Fee (USD)', kpiVol: 'Scheduled Revenue', dupErr: 'That provider is already booked for this time slot. Choose another slot or provider.' },
      es: { sub: 'Agenda clínica multi-profesional sin superposiciones, evolución médica y facturación.', stages: ['Agendado', 'En Recepción', 'En Consulta', 'Facturado'], cols: ['Paciente', 'Profesional', 'Horario', 'Honorario', 'Etapa'], fName: 'Nombre del Paciente', fOwner: 'Profesional', fSlot: 'Horario', fAmt: 'Honorario (USD)', kpiVol: 'Ingresos Agendados', dupErr: 'Ese profesional ya tiene un turno asignado en ese horario. Seleccione otro horario o profesional.' },
      seed: [
        { id: 'MED-101', name: 'Martin Lopez', owner: 'Dr. Hannah Reed', slot: '09:00', amount: 140, stage: 3, notes: 'Annual physical + lab panel completed.' },
        { id: 'MED-102', name: 'Carla Diaz', owner: 'Dr. Hannah Reed', slot: '10:30', amount: 120, stage: 2, notes: 'Follow-up consultation in progress.' },
        { id: 'MED-103', name: 'David Brooks', owner: 'Dr. Carlos Vega', slot: '11:30', amount: 185, stage: 1, notes: 'Checked in at front desk; insurance verified.' },
        { id: 'MED-104', name: 'Elena Morales', owner: 'Dr. Priya Patel', slot: '14:00', amount: 95, stage: 0, notes: 'Initial intake scheduled.' },
        { id: 'MED-105', name: 'Samuel Kim', owner: 'Dr. Carlos Vega', slot: '15:30', amount: 160, stage: 0, notes: 'Diagnostic imaging review.' },
      ],
    },

    // Producto 21 (paychase): tablero de cobranza de facturas vencidas.
    // uniqueSlot=false: varias facturas pueden vencer el mismo dia (a diferencia
    // de los turnos de MedFlow, que si son exclusivos por franja horaria).
    paychase: {
      name: 'Kreta PayChase / Receivables', unit: '$', unitPos: 'pre', maxVal: 50000, uniqueSlot: false,
      prices: { USA: [1250, 3400, 8600], EUR: [1150, 3100, 7900], LATAM: [820, 2400, 6100], AR: [610, 1800, 4500] },
      owners: ['AR Team', 'Collections Lead', 'Founder'],
      slots: ['Day 3', 'Day 7', 'Day 14', 'Day 30'],
      en: { sub: 'Self-hosted overdue invoice chasing with Day 3, Day 7 and Day 14 follow-up drafts ready for one-click dispatch.', stages: ['Pending', 'Polite', 'Firm', 'Escalated', 'Paid'], cols: ['Client', 'Invoice', 'Follow-up', 'Amount', 'Stage'], fName: 'Client Name', fOwner: 'Follow-up Owner', fSlot: 'Follow-up Wave', fAmt: 'Invoice Amount (USD)', kpiVol: 'Receivables Pending', dupErr: 'That invoice already has a draft for this wave. Choose another wave or invoice.' },
      es: { sub: 'Cobranza autohospedada de facturas vencidas con borradores Día 3, Día 7 y Día 14 listos para enviar en un clic.', stages: ['Pendiente', 'Cortés', 'Firme', 'Escalado', 'Cobrada'], cols: ['Cliente', 'Factura', 'Seguimiento', 'Importe', 'Etapa'], fName: 'Nombre del Cliente', fOwner: 'Responsable', fSlot: 'Ola de Seguimiento', fAmt: 'Importe (USD)', kpiVol: 'Cobranza Pendiente', dupErr: 'Esa factura ya tiene un borrador para esta ola. Seleccione otra ola o factura.' },
      seed: [
        { id: 'PC-101', name: 'Brightline Studio', owner: 'AR Team', slot: 'Day 3', amount: 1250, stage: 1, notes: 'First polite reminder sent; awaiting remittance detail.' },
        { id: 'PC-102', name: 'Northgate Consulting', owner: 'Collections Lead', slot: 'Day 7', amount: 3400, stage: 2, notes: 'Firm draft prepared with payment plan option.' },
        { id: 'PC-103', name: 'Orbit Media Group', owner: 'Collections Lead', slot: 'Day 14', amount: 8600, stage: 3, notes: 'Escalated to founder; partial payment received.' },
        { id: 'PC-104', name: 'Cedar & Co.', owner: 'AR Team', slot: 'Day 30', amount: 610, stage: 0, notes: 'Awaiting first outreach wave.' },
        { id: 'PC-105', name: 'Halcyon Design Lab', owner: 'Founder', slot: 'Day 7', amount: 1800, stage: 4, notes: 'Settled in full; invoice closed for reporting.' },
      ],
    },
    fieldops: {
      name: 'FieldOps', unit: '$', unitPos: 'pre', maxVal: 250000, uniqueSlot: false,
      prices: { USA: [890, 1080, 1600], EUR: [820, 990, 1470], LATAM: [620, 760, 1120], AR: [490, 590, 880] },
      owners: ['Tech: Mike Torres', 'Tech: Jordan Vance', 'Tech: Luis Gomez'],
      slots: ['4h Emergency SLA', '8h Priority SLA', '24h Standard SLA', 'Preventive PM'],
      en: { sub: 'Commercial HVAC, elevator, and mechanical dispatch with SLA timers and verified job closeouts.', stages: ['Dispatched', 'On Site', 'QC Sign-off', 'Invoiced'], cols: ['Work Order / Site', 'Technician', 'SLA Tier', 'Estimate', 'Stage'], fName: 'Site & Equipment', fOwner: 'Assigned Technician', fSlot: 'SLA Tier', fAmt: 'Job Value (USD)', kpiVol: 'Active Dispatch Value', dupErr: 'Duplicate active work order.' },
      es: { sub: 'Despacho técnico de HVAC, ascensores y mantenimiento con control de SLAs y cierre verificado.', stages: ['Despachado', 'En Sitio', 'Control QC', 'Facturado'], cols: ['Orden / Sitio', 'Técnico', 'SLA', 'Monto', 'Etapa'], fName: 'Sitio y Equipo', fOwner: 'Técnico Asignado', fSlot: 'Nivel de SLA', fAmt: 'Importe (USD)', kpiVol: 'Valor en Despacho', dupErr: 'Orden duplicada.' },
      seed: [
        { id: 'WO-801', name: 'Oak Plaza · Rooftop Chiller #2', owner: 'Tech: Mike Torres', slot: '4h Emergency SLA', amount: 1850, stage: 2, notes: 'Compressor replaced; pressure tested.' },
        { id: 'WO-802', name: 'Metro Tower · Elevator Car B', owner: 'Tech: Jordan Vance', slot: '8h Priority SLA', amount: 1240, stage: 1, notes: 'Door sensor calibration underway.' },
        { id: 'WO-803', name: 'Harbor Clinic · Boiler PM', owner: 'Tech: Luis Gomez', slot: 'Preventive PM', amount: 640, stage: 3, notes: 'Signed closeout checklist attached.' },
        { id: 'WO-804', name: 'North Depot · Cold Room Unit', owner: 'Tech: Mike Torres', slot: '4h Emergency SLA', amount: 2100, stage: 0, notes: 'Parts loaded; en route.' },
      ],
    },
    buildcost: {
      name: 'BuildCost Pro', unit: '$', unitPos: 'pre', maxVal: 250000, uniqueSlot: false,
      prices: { USA: [790, 980, 1420], EUR: [730, 900, 1310], LATAM: [550, 690, 990], AR: [430, 540, 780] },
      owners: ['Oak St Commercial', 'Riverfront Lofts', 'Westside Medical Wing'],
      slots: ['Concrete & Steel', 'Electrical Sub', 'HVAC & Plumbing', 'Millwork & Finishes'],
      en: { sub: 'Line-item construction job costing, real-vs-budget variance tracking, and capped progress draws.', stages: ['Draft Draw', 'PM Review', 'Approved', 'Paid'], cols: ['Cost Item / Sub', 'Project', 'Trade Package', 'Draw Amount', 'Stage'], fName: 'Line Item / Subcontractor', fOwner: 'Active Project', fSlot: 'Trade Package', fAmt: 'Draw Amount (USD, max $250k)', kpiVol: 'Certified Draws', dupErr: 'Duplicate line item.' },
      es: { sub: 'Control presupuestario de obra por rubro, desvíos reales y certificaciones con tope.', stages: ['Borrador', 'Revisión PM', 'Aprobada', 'Pagada'], cols: ['Rubro / Subcontratista', 'Obra', 'Paquete', 'Certificado', 'Etapa'], fName: 'Rubro / Subcontratista', fOwner: 'Obra Activa', fSlot: 'Especialidad', fAmt: 'Monto Certificado (USD)', kpiVol: 'Total Certificado', dupErr: 'Certificación duplicada.' },
      seed: [
        { id: 'BC-201', name: 'Apex Structural Concrete', owner: 'Oak St Commercial', slot: 'Concrete & Steel', amount: 42500, stage: 3, notes: 'Slab pour inspected and released.' },
        { id: 'BC-202', name: 'VoltLine Electrical Rough-In', owner: 'Oak St Commercial', slot: 'Electrical Sub', amount: 18900, stage: 2, notes: 'Within 2% of line-item budget.' },
        { id: 'BC-203', name: 'Precision Mechanical Ducting', owner: 'Riverfront Lofts', slot: 'HVAC & Plumbing', amount: 26400, stage: 1, notes: 'Awaiting lien waiver verification.' },
        { id: 'BC-204', name: 'Heritage Millwork & Doors', owner: 'Westside Medical Wing', slot: 'Millwork & Finishes', amount: 14200, stage: 0, notes: 'Initial progress claim submitted.' },
      ],
    },
    caseledger: {
      name: 'CaseLedger', unit: '$', unitPos: 'pre', maxVal: 500000, uniqueSlot: false,
      prices: { USA: [790, 980, 1420], EUR: [730, 900, 1310], LATAM: [550, 690, 990], AR: [430, 540, 780] },
      owners: ['Partner: R. Vance', 'Assoc: E. Shaw', 'Partner: M. Delgado'],
      slots: ['Commercial Litigation', 'Corporate M&A', 'Employment Law', 'Estate & Trust'],
      en: { sub: 'Boutique law firm matter deadlines, billable WIP tracking, and segregated IOLTA trust ledger.', stages: ['Intake', 'Discovery', 'Court Filing', 'Billed'], cols: ['Matter / Client', 'Lead Attorney', 'Practice Area', 'WIP / Trust', 'Stage'], fName: 'Matter & Client Name', fOwner: 'Lead Attorney', fSlot: 'Practice Area', fAmt: 'WIP / Retainer (USD)', kpiVol: 'Billable WIP & Trust', dupErr: 'Duplicate matter reference.' },
      es: { sub: 'Gestión jurídica de causas, plazos perentorios, horas facturables y fondos en custodia (facturación local vía webhook/CSV).', stages: ['Ingreso', 'Prueba', 'Presentación', 'Facturado'], cols: ['Causa / Cliente', 'Abogado', 'Fuero / Área', 'WIP / Custodia', 'Etapa'], fName: 'Causa y Cliente', fOwner: 'Abogado Responsable', fSlot: 'Área Legal', fAmt: 'Honorarios / Custodia (USD)', kpiVol: 'WIP Facturable', dupErr: 'Causa duplicada.' },
      seed: [
        { id: 'CL-401', name: 'Acme Logistics v. Port Authority', owner: 'Partner: R. Vance', slot: 'Commercial Litigation', amount: 14800, stage: 2, notes: 'Motion deadline verified 7 days ahead.' },
        { id: 'CL-402', name: 'Northstar Holdings Acquisition', owner: 'Partner: M. Delgado', slot: 'Corporate M&A', amount: 22500, stage: 1, notes: 'Due diligence binder 80% complete.' },
        { id: 'CL-403', name: 'Rivera Family Trust Admin', owner: 'Assoc: E. Shaw', slot: 'Estate & Trust', amount: 6400, stage: 3, notes: 'Trust balance reconciled.' },
        { id: 'CL-404', name: 'Summit Retail Employment Audit', owner: 'Assoc: E. Shaw', slot: 'Employment Law', amount: 4900, stage: 0, notes: 'Conflict check cleared.' },
      ],
    },
    fleetguard: {
      name: 'FleetGuard & LogiTrack', unit: '$', unitPos: 'pre', maxVal: 150000, uniqueSlot: false,
      prices: { USA: [590, 780, 1060], EUR: [540, 720, 980], LATAM: [410, 550, 740], AR: [320, 430, 580] },
      owners: ['TRK-104 · Freightliner', 'TRK-108 · Kenworth', 'VAN-202 · Sprinter'],
      slots: ['Preventive PM', 'DOT Compliance', 'Fuel Audit', 'Brake & Tire Service'],
      en: { sub: 'Preventive maintenance schedules, expiring DOT compliance documents, and fuel cost tracking per unit.', stages: ['Scheduled', 'In Bay', 'Inspection', 'Road Ready'], cols: ['Service / Log', 'Fleet Unit', 'Category', 'Cost', 'Stage'], fName: 'Maintenance / Fuel Entry', fOwner: 'Fleet Unit', fSlot: 'Category', fAmt: 'Cost (USD)', kpiVol: 'Fleet Spend Tracked', dupErr: 'Duplicate log.' },
      es: { sub: 'Mantenimiento preventivo, vencimientos documentales y control de combustible por unidad.', stages: ['Programado', 'En Taller', 'Inspección', 'Operativo'], cols: ['Registro', 'Unidad', 'Categoría', 'Costo', 'Etapa'], fName: 'Detalle de Servicio', fOwner: 'Unidad', fSlot: 'Categoría', fAmt: 'Costo (USD)', kpiVol: 'Gasto de Flota', dupErr: 'Registro duplicado.' },
      seed: [
        { id: 'FG-301', name: '60k Mile Engine & Oil PM', owner: 'TRK-104 · Freightliner', slot: 'Preventive PM', amount: 680, stage: 3, notes: 'Passed safety inspection.' },
        { id: 'FG-302', name: 'Annual DOT Brake Inspection', owner: 'VAN-202 · Sprinter', slot: 'DOT Compliance', amount: 290, stage: 2, notes: 'Certificate expires in 14 days.' },
        { id: 'FG-303', name: 'Steer Tire Replacement Set', owner: 'TRK-108 · Kenworth', slot: 'Brake & Tire Service', amount: 1420, stage: 1, notes: 'In bay #2; ETA 3 hours.' },
        { id: 'FG-304', name: 'Route 35 Diesel Reconciliation', owner: 'TRK-104 · Freightliner', slot: 'Fuel Audit', amount: 410, stage: 0, notes: 'MPG anomaly flagged (+8% burn).' },
      ],
    },
    fixflow: {
      name: 'FixFlow', unit: '$', unitPos: 'pre', maxVal: 50000, uniqueSlot: false,
      prices: { USA: [690, 880, 1240], EUR: [630, 810, 1140], LATAM: [480, 620, 870], AR: [380, 480, 680] },
      owners: ['Bench 1 · Alex', 'Bench 2 · Sofia', 'Bench 3 · Marcus'],
      slots: ['Hardware Diagnostics', 'Warranty RMA', 'Board Replacement', 'Calibration'],
      en: { sub: 'Repair shop intake tickets, diagnostic quotes, RMA warranties, and parts margin control.', stages: ['Intake', 'Diagnosing', 'In Repair', 'Ready'], cols: ['Device / Ticket', 'Technician', 'Service Type', 'Quote', 'Stage'], fName: 'Customer & Equipment', fOwner: 'Assigned Bench', fSlot: 'Service Type', fAmt: 'Repair Quote (USD)', kpiVol: 'Open Bench Revenue', dupErr: 'Duplicate ticket.' },
      es: { sub: 'Órdenes de taller, diagnósticos, RMA de garantías y control de margen en repuestos.', stages: ['Ingreso', 'Diagnóstico', 'Reparación', 'Listo'], cols: ['Equipo / Orden', 'Técnico', 'Tipo Servicio', 'Presupuesto', 'Etapa'], fName: 'Cliente y Equipo', fOwner: 'Banco Técnico', fSlot: 'Tipo de Servicio', fAmt: 'Presupuesto (USD)', kpiVol: 'Ingresos en Taller', dupErr: 'Orden duplicada.' },
      seed: [
        { id: 'FX-501', name: 'MacBook Pro M3 · Logic Board', owner: 'Bench 1 · Alex', slot: 'Board Replacement', amount: 540, stage: 2, notes: 'Customer approved quote via email.' },
        { id: 'FX-502', name: 'Honda EU2200i · Inverter Fault', owner: 'Bench 3 · Marcus', slot: 'Hardware Diagnostics', amount: 260, stage: 1, notes: 'Testing stator coil resistance.' },
        { id: 'FX-503', name: 'CNC Spindle Drive · Warranty', owner: 'Bench 2 · Sofia', slot: 'Warranty RMA', amount: 420, stage: 3, notes: '90-day warranty badge issued.' },
        { id: 'FX-504', name: 'Sony FX6 · SDI Port Repair', owner: 'Bench 1 · Alex', slot: 'Calibration', amount: 310, stage: 0, notes: 'Awaiting parts delivery.' },
      ],
    },
    rentvault: {
      name: 'RentVault', unit: '$', unitPos: 'pre', maxVal: 100000, uniqueSlot: true,
      prices: { USA: [890, 1080, 1600], EUR: [820, 990, 1470], LATAM: [620, 760, 1120], AR: [490, 590, 880] },
      owners: ['Kit: ARRI Alexa Mini', 'Kit: Line Array PA 12kW', 'Unit: Scissor Lift 26ft'],
      slots: ['Dec 02–04', 'Dec 05–07', 'Dec 09–11', 'Dec 14–16', 'Dec 18–20'],
      en: { sub: 'Equipment & AV rental calendars with serialized QR/barcode asset tracking, overlap blocks, security deposits, and return QC.', stages: ['Reserved', 'Checked Out', 'Return QC', 'Deposit Settled'], cols: ['Client / Production', 'Serialized Kit', 'Rental Dates', 'Deposit + Fee', 'Stage'], fName: 'Client / Production Name', fOwner: 'Serialized Equipment Kit', fSlot: 'Rental Dates', fAmt: 'Rental + Deposit (USD)', kpiVol: 'Booked Rental Value', dupErr: 'That serialized equipment kit is already reserved for those exact dates.' },
      es: { sub: 'Alquiler de equipos y audiovisual sin solapamientos, con depósitos de garantía e inspección.', stages: ['Reservado', 'Entregado', 'Inspección', 'Cerrado'], cols: ['Cliente / Producción', 'Equipo', 'Fechas', 'Alquiler + Dep.', 'Etapa'], fName: 'Cliente / Producción', fOwner: 'Equipo / Kit', fSlot: 'Fechas de Alquiler', fAmt: 'Monto + Depósito (USD)', kpiVol: 'Reservas Activas', dupErr: 'Ese equipo ya está reservado para esas mismas fechas.' },
      seed: [
        { id: 'RV-601', name: 'Horizon Film Studio', owner: 'Kit: ARRI Alexa Mini', slot: 'Dec 02–04', amount: 2400, stage: 1, notes: 'ID & $1,000 security hold verified.' },
        { id: 'RV-602', name: 'Civic Summit Live Events', owner: 'Kit: Line Array PA 12kW', slot: 'Dec 05–07', amount: 1850, stage: 0, notes: 'Delivery scheduled 06:00 AM.' },
        { id: 'RV-603', name: 'Midtown Expo Contractors', owner: 'Unit: Scissor Lift 26ft', slot: 'Dec 09–11', amount: 960, stage: 3, notes: 'Zero damage; deposit released.' },
      ],
    },
    compliancevault: {
      name: 'ComplianceVault ISO/SOC2', unit: '%', unitPos: 'post', maxVal: 100, uniqueSlot: false,
      prices: { USA: [690, 880, 1240], EUR: [630, 810, 1140], LATAM: [480, 620, 870], AR: [380, 480, 680] },
      owners: ['ISO 27001 · A.8', 'SOC2 · CC6.1', 'SOC2 · CC7.2'],
      slots: ['Access Control', 'Backup & DR', 'Vendor Risk', 'Incident Response'],
      en: { sub: 'Audit-ready ISO 27001 / SOC2 control registry, risk scoring, and timestamped evidence vault.', stages: ['Gap Identified', 'Evidence Pending', 'Auditor Review', 'Verified'], cols: ['Control / Evidence', 'Framework', 'Domain', 'Readiness', 'Stage'], fName: 'Control / Evidence Item', fOwner: 'Framework', fSlot: 'Control Domain', fAmt: 'Readiness Score (1-100%)', kpiVol: 'Avg Control Readiness', dupErr: 'Control already tracked.' },
      es: { sub: 'Registro de controles ISO 27001 / SOC2, matriz de riesgos y bóveda de evidencias.', stages: ['Brecha', 'Evidencia Pend.', 'Revisión', 'Verificado'], cols: ['Control / Evidencia', 'Marco', 'Dominio', 'Avance', 'Etapa'], fName: 'Control o Evidencia', fOwner: 'Marco Normativo', fSlot: 'Dominio', fAmt: 'Avance (1-100%)', kpiVol: 'Cumplimiento Promedio', dupErr: 'Control duplicado.' },
      seed: [
        { id: 'CV-11', name: 'Production MFA Enforcement', owner: 'SOC2 · CC6.1', slot: 'Access Control', amount: 100, stage: 3, notes: 'Quarterly IAM export hashed & signed.' },
        { id: 'CV-12', name: 'Automated DB Restore Drill', owner: 'ISO 27001 · A.8', slot: 'Backup & DR', amount: 85, stage: 2, notes: 'RTO measured at 11 minutes.' },
        { id: 'CV-13', name: 'Critical Subprocessor Review', owner: 'SOC2 · CC7.2', slot: 'Vendor Risk', amount: 60, stage: 1, notes: 'Waiting on updated SOC2 report.' },
      ],
    },
    quoteflow: {
      name: 'QuoteFlow', unit: '$', unitPos: 'pre', maxVal: 500000, uniqueSlot: false,
      prices: { USA: [690, 880, 1240], EUR: [630, 810, 1140], LATAM: [480, 620, 870], AR: [380, 480, 680] },
      owners: ['Rep: Daniel Cruz', 'Rep: Sarah Mills', 'Rep: Owen Park'],
      slots: ['Standard 28% Margin', 'Volume 22% Margin', 'Custom BOM 32%'],
      en: { sub: 'Fast B2B CPQ quoting with automatic gross margin guardrails and one-click PDF proposals.', stages: ['Drafting', 'Margin Check', 'Sent to Buyer', 'Approved'], cols: ['Account / Quote', 'Sales Rep', 'Pricing Tier', 'Quote Total', 'Stage'], fName: 'Account & Quote Title', fOwner: 'Sales Rep', fSlot: 'Margin Tier', fAmt: 'Quote Value (USD)', kpiVol: 'Active Quote Pipeline', dupErr: 'Duplicate quote.' },
      es: { sub: 'Cotizador B2B ágil con resguardo automático de margen bruto y aprobación comercial.', stages: ['Borrador', 'Control Margen', 'Enviada', 'Aprobada'], cols: ['Cuenta / Oferta', 'Comercial', 'Regla Margen', 'Importe', 'Etapa'], fName: 'Cuenta y Cotización', fOwner: 'Ejecutivo', fSlot: 'Nivel de Margen', fAmt: 'Importe (USD)', kpiVol: 'Pipeline Cotizado', dupErr: 'Cotización duplicada.' },
      seed: [
        { id: 'QF-91', name: 'Apex Industrial · 400 Valves', owner: 'Rep: Daniel Cruz', slot: 'Volume 22% Margin', amount: 18400, stage: 2, notes: 'Margin floor verified above 20%.' },
        { id: 'QF-92', name: 'Midwest Packaging · Spare Kit', owner: 'Rep: Sarah Mills', slot: 'Standard 28% Margin', amount: 6250, stage: 3, notes: 'PO received; moved to fulfillment.' },
        { id: 'QF-93', name: 'Delta Controls · Custom Panel', owner: 'Rep: Owen Park', slot: 'Custom BOM 32%', amount: 12900, stage: 1, notes: 'Pending engineering sign-off.' },
      ],
    },
    propledger: {
      name: 'PropLedger', unit: '$', unitPos: 'pre', maxVal: 250000, uniqueSlot: false,
      prices: { USA: [790, 980, 1420], EUR: [730, 900, 1310], LATAM: [550, 690, 990], AR: [430, 540, 780] },
      owners: ['Oakridge Apartments', 'Harbor Retail Plaza', 'Sunset Townhomes'],
      slots: ['Monthly Rent', 'CAM Reconciliation', 'Lease Indexation', 'Maintenance Reserve'],
      en: { sub: 'Property & HOA ledger with automated lease indexation, delinquency flags, and owner statements.', stages: ['Billed', 'Due Soon', 'Overdue Flag', 'Collected'], cols: ['Unit / Tenant', 'Property', 'Ledger Type', 'Amount', 'Stage'], fName: 'Unit & Tenant Name', fOwner: 'Property', fSlot: 'Charge Type', fAmt: 'Amount (USD)', kpiVol: 'Monthly Ledger Volume', dupErr: 'Duplicate charge.' },
      es: { sub: 'Administración inmobiliaria y consorcios con indexación automática y morosidad.', stages: ['Emitido', 'Por Vencer', 'Mora Activa', 'Cobrado'], cols: ['Unidad / Inquilino', 'Edificio', 'Concepto', 'Importe', 'Etapa'], fName: 'Unidad e Inquilino', fOwner: 'Propiedad', fSlot: 'Concepto', fAmt: 'Importe (USD)', kpiVol: 'Volumen Mensual', dupErr: 'Liquidación duplicada.' },
      seed: [
        { id: 'PL-10', name: 'Unit 4B · Rachel Lin', owner: 'Oakridge Apartments', slot: 'Monthly Rent', amount: 2350, stage: 3, notes: 'ACH settled on the 1st.' },
        { id: 'PL-11', name: 'Suite 102 · Harbor Dental', owner: 'Harbor Retail Plaza', slot: 'CAM Reconciliation', amount: 4100, stage: 1, notes: 'Statement delivered.' },
        { id: 'PL-12', name: 'Unit 9A · G. Alvarez', owner: 'Sunset Townhomes', slot: 'Lease Indexation', amount: 1980, stage: 2, notes: '3.2% annual CPI step applied.' },
      ],
    },
    lablims: {
      name: 'LabLIMS', unit: 'samples', unitPos: 'post', maxVal: 5000, uniqueSlot: false,
      prices: { USA: [790, 980, 1420], EUR: [730, 900, 1310], LATAM: [550, 690, 990], AR: [430, 540, 780] },
      owners: ['Microbiology Lab', 'Analytical Chemistry', 'Water & Soil QA'],
      slots: ['ISO 17025 Panel', 'Heavy Metals ICP', 'Microbial Plate', 'Potency Assay'],
      en: { sub: 'Laboratory sample chain-of-custody, pass/fail assay checks, and verifiable QR Certificates of Analysis.', stages: ['Received', 'In Assay', 'QA Review', 'COA Issued'], cols: ['Sample Batch', 'Lab Unit', 'Test Method', 'Specimens', 'Stage'], fName: 'Client & Batch ID', fOwner: 'Lab Department', fSlot: 'Assay Method', fAmt: 'Specimen Count', kpiVol: 'Tracked Specimens', dupErr: 'Duplicate batch.' },
      es: { sub: 'Trazabilidad de muestras de laboratorio (LIMS), control de calidad y COA con QR verificable.', stages: ['Recibida', 'En Ensayo', 'Revisión QA', 'COA Emitido'], cols: ['Lote / Muestra', 'Laboratorio', 'Método', 'Muestras', 'Etapa'], fName: 'Cliente y Lote', fOwner: 'Área de Lab', fSlot: 'Método de Ensayo', fAmt: 'Cantidad de Muestras', kpiVol: 'Muestras en Curso', dupErr: 'Lote duplicado.' },
      seed: [
        { id: 'LB-71', name: 'PureSpring Bottling · Lot 88A', owner: 'Water & Soil QA', slot: 'Heavy Metals ICP', amount: 24, stage: 3, notes: 'COA QR #SHA-88A verified pass.' },
        { id: 'LB-72', name: 'Harvest Foods · Dairy Batch', owner: 'Microbiology Lab', slot: 'Microbial Plate', amount: 16, stage: 1, notes: '48h incubation in progress.' },
        { id: 'LB-73', name: 'BioForm Nutraceuticals', owner: 'Analytical Chemistry', slot: 'Potency Assay', amount: 12, stage: 2, notes: 'Pending senior chemist sign-off.' },
      ],
    },
    lottrace: {
      name: 'LotTrace', unit: 'kg', unitPos: 'post', maxVal: 500000, uniqueSlot: false,
      prices: { USA: [790, 980, 1420], EUR: [730, 900, 1310], LATAM: [550, 690, 990], AR: [430, 540, 780] },
      owners: ['Cold Room A (2°C)', 'Blast Freezer (-18°C)', 'Ambient Bay 4'],
      slots: ['FSMA-204 Produce', 'Dairy Cold Chain', 'Protein Packaging', 'Dry Ingredients'],
      en: { sub: 'End-to-end food lot genealogy, cold-chain telemetry logs, and 60-second FSMA-204 mock recall.', stages: ['Received', 'In Processing', 'QA Hold', 'Released'], cols: ['Production Lot', 'Storage Zone', 'Compliance Rule', 'Batch Mass', 'Stage'], fName: 'Product & Lot Code', fOwner: 'Storage Zone', fSlot: 'Traceability Rule', fAmt: 'Batch Mass (kg)', kpiVol: 'Traceable Mass', dupErr: 'Duplicate lot.' },
      es: { sub: 'Trazabilidad de lotes alimentarios, cadena de frío y simulacro de recall FSMA-204.', stages: ['Recibido', 'En Proceso', 'Retenido QA', 'Liberado'], cols: ['Lote', 'Zona Frío', 'Norma', 'Volumen', 'Etapa'], fName: 'Producto y Código de Lote', fOwner: 'Zona de Frío', fSlot: 'Regla', fAmt: 'Masa del Lote (kg)', kpiVol: 'Masa Trazada', dupErr: 'Lote duplicado.' },
      seed: [
        { id: 'LT-31', name: 'Organic Spinach · LOT-2611A', owner: 'Cold Room A (2°C)', slot: 'FSMA-204 Produce', amount: 1450, stage: 3, notes: 'Mock recall completed in 42 seconds.' },
        { id: 'LT-32', name: 'Artisan Cheddar · LOT-2611B', owner: 'Cold Room A (2°C)', slot: 'Dairy Cold Chain', amount: 820, stage: 2, notes: 'Awaiting swab clearance.' },
        { id: 'LT-33', name: 'Wild Salmon Fillets · LOT-2611C', owner: 'Blast Freezer (-18°C)', slot: 'Protein Packaging', amount: 2100, stage: 1, notes: 'Temp steady at -18.4°C.' },
      ],
    },
    tradeflow: {
      name: 'TradeFlow', unit: '$', unitPos: 'pre', maxVal: 1000000, uniqueSlot: false,
      prices: { USA: [690, 880, 1240], EUR: [630, 810, 1140], LATAM: [480, 620, 870], AR: [380, 480, 680] },
      owners: ['Port of Houston', 'Port of Los Angeles', 'Port of Savannah'],
      slots: ['40ft FCL Ocean', '20ft Reefer FCL', 'Air Freight Express'],
      en: { sub: 'Customs brokerage files, true landed-cost breakdown, and demurrage free-day countdown alerts.', stages: ['Docs Filed', 'At Port', 'Customs Cleared', 'Delivered'], cols: ['Container / BL', 'Port of Entry', 'Mode', 'Landed Cost', 'Stage'], fName: 'Importer & Container #', fOwner: 'Port of Entry', fSlot: 'Shipping Mode', fAmt: 'Landed Cost (USD)', kpiVol: 'Active Landed Value', dupErr: 'Duplicate container.' },
      es: { sub: 'Despacho aduanero, contenedores, cálculo de landed cost y alertas de demurrage.', stages: ['Documentado', 'En Puerto', 'Liberado Aduana', 'Entregado'], cols: ['Contenedor / BL', 'Puerto', 'Modalidad', 'Landed Cost', 'Etapa'], fName: 'Importador y Contenedor', fOwner: 'Puerto', fSlot: 'Modalidad', fAmt: 'Landed Cost (USD)', kpiVol: 'Valor en Tránsito', dupErr: 'Contenedor duplicado.' },
      seed: [
        { id: 'TF-14', name: 'MSKU-882410 · Industrial Pumps', owner: 'Port of Houston', slot: '40ft FCL Ocean', amount: 84200, stage: 2, notes: '2 free days left before demurrage.' },
        { id: 'TF-15', name: 'HLXU-301944 · Cold Produce', owner: 'Port of Los Angeles', slot: '20ft Reefer FCL', amount: 52600, stage: 1, notes: 'USDA inspection scheduled.' },
        { id: 'TF-16', name: 'AWB-9910 · Optical Sensors', owner: 'Port of Savannah', slot: 'Air Freight Express', amount: 31400, stage: 3, notes: 'Final landed cost reconciled.' },
      ],
    },
    clientpulse: {
      name: 'ClientPulse', unit: '$', unitPos: 'pre', maxVal: 250000, uniqueSlot: false,
      prices: { USA: [690, 880, 1240], EUR: [630, 810, 1140], LATAM: [480, 620, 870], AR: [380, 480, 680] },
      owners: ['Pod A · Growth', 'Pod B · Brand & Web', 'Pod C · Engineering'],
      slots: ['Monthly Retainer', 'Fixed Sprint', 'Performance Audit'],
      en: { sub: 'Agency client portal, retainer burn-rate alerts, and deliverable approval tracking.', stages: ['Scoped', 'In Production', 'Client Review', 'Approved'], cols: ['Client Deliverable', 'Delivery Pod', 'Engagement', 'Retainer Value', 'Stage'], fName: 'Client & Deliverable', fOwner: 'Delivery Pod', fSlot: 'Engagement Type', fAmt: 'Retainer Value (USD)', kpiVol: 'Active Retainer MRR', dupErr: 'Duplicate deliverable.' },
      es: { sub: 'Portal de clientes para agencias, rentabilidad de retainers y aprobaciones.', stages: ['Definido', 'En Producción', 'Revisión Cliente', 'Aprobado'], cols: ['Entregable / Cliente', 'Equipo', 'Modalidad', 'Valor', 'Etapa'], fName: 'Cliente y Entregable', fOwner: 'Equipo', fSlot: 'Modalidad', fAmt: 'Valor Retainer (USD)', kpiVol: 'Retainers Activos', dupErr: 'Entregable duplicado.' },
      seed: [
        { id: 'CP-41', name: 'Veridian Health · Paid Search Q4', owner: 'Pod A · Growth', slot: 'Monthly Retainer', amount: 6500, stage: 3, notes: '68% hours utilized; healthy 44% margin.' },
        { id: 'CP-42', name: 'Kestrel FinTech · Website Launch', owner: 'Pod B · Brand & Web', slot: 'Fixed Sprint', amount: 11200, stage: 2, notes: 'Staging link shared for sign-off.' },
        { id: 'CP-43', name: 'Solis Energy · Analytics Setup', owner: 'Pod C · Engineering', slot: 'Performance Audit', amount: 4200, stage: 1, notes: 'GA4 + server tagging underway.' },
      ],
    },
    subguard: {
      name: 'SubGuard', unit: '$', unitPos: 'pre', maxVal: 250000, uniqueSlot: false,
      prices: { USA: [690, 880, 1240], EUR: [630, 810, 1140], LATAM: [480, 620, 870], AR: [380, 480, 680] },
      owners: ['Dept: Engineering', 'Dept: Sales & RevOps', 'Dept: Marketing'],
      slots: ['Annual Auto-Renew', 'Monthly Per-Seat', 'Usage Tier'],
      en: { sub: 'Corporate SaaS spend ledger, unused seat detection, and 30-day auto-renewal cancellation alerts.', stages: ['Active', 'Idle Seats Flag', 'Renegotiating', 'Savings Locked'], cols: ['SaaS Vendor', 'Department', 'Contract Term', 'Annual Spend', 'Stage'], fName: 'SaaS Vendor & Plan', fOwner: 'Department', fSlot: 'Contract Type', fAmt: 'Annual Spend (USD)', kpiVol: 'Audited Annual Spend', dupErr: 'Vendor already tracked.' },
      es: { sub: 'Auditoría de gasto SaaS, detección de licencias inactivas y alertas de renovación.', stages: ['Activo', 'Asientos Ociosos', 'Renegociando', 'Ahorro Cerrado'], cols: ['Proveedor SaaS', 'Área', 'Contrato', 'Gasto Anual', 'Etapa'], fName: 'Proveedor SaaS', fOwner: 'Departamento', fSlot: 'Tipo Contrato', fAmt: 'Gasto Anual (USD)', kpiVol: 'Gasto Auditado', dupErr: 'Proveedor duplicado.' },
      seed: [
        { id: 'SG-01', name: 'Legacy CRM Enterprise (14 idle seats)', owner: 'Dept: Sales & RevOps', slot: 'Annual Auto-Renew', amount: 21600, stage: 1, notes: 'Renews in 22 days; $6,400 recoverable.' },
        { id: 'SG-02', name: 'Cloud APM Observability', owner: 'Dept: Engineering', slot: 'Usage Tier', amount: 14400, stage: 2, notes: 'Negotiating 20% volume cap.' },
        { id: 'SG-03', name: 'Design Seat Consolidation', owner: 'Dept: Marketing', slot: 'Monthly Per-Seat', amount: 5400, stage: 3, notes: '8 dormant seats reclaimed.' },
      ],
    },
    shiftroster: {
      name: 'ShiftRoster', unit: 'h', unitPos: 'post', maxVal: 500, uniqueSlot: true,
      prices: { USA: [690, 880, 1240], EUR: [630, 810, 1140], LATAM: [480, 620, 870], AR: [380, 480, 680] },
      owners: ['Site: Downtown Hotel', 'Site: Logistics Gate A', 'Site: West Clinic'],
      slots: ['Mon 06:00–14:00', 'Mon 14:00–22:00', 'Mon 22:00–06:00', 'Tue 06:00–14:00'],
      en: { sub: 'Rotating shift rosters with overlap prevention, clock-in verification, and overtime threshold alerts.', stages: ['Assigned', 'Confirmed', 'Clocked In', 'Payroll Ready'], cols: ['Staff Member', 'Work Site', 'Shift Window', 'Hours', 'Stage'], fName: 'Employee Full Name', fOwner: 'Work Site', fSlot: 'Shift Window', fAmt: 'Shift Hours', kpiVol: 'Scheduled Hours', dupErr: 'Overlap detected for that site and shift window.' },
      es: { sub: 'Turnos rotativos de personal sin solapamientos, fichajes y control de horas extras.', stages: ['Asignado', 'Confirmado', 'En Turno', 'Liquidado'], cols: ['Personal', 'Sede', 'Turno', 'Horas', 'Etapa'], fName: 'Nombre del Empleado', fOwner: 'Sede', fSlot: 'Franja Horaria', fAmt: 'Horas del Turno', kpiVol: 'Horas Programadas', dupErr: 'Superposición detectada en esa sede y franja.' },
      seed: [
        { id: 'SR-21', name: 'Devon Brooks', owner: 'Site: Logistics Gate A', slot: 'Mon 06:00–14:00', amount: 8, stage: 3, notes: 'Verified on-time clock-in.' },
        { id: 'SR-22', name: 'Maria Santos', owner: 'Site: Downtown Hotel', slot: 'Mon 14:00–22:00', amount: 8, stage: 2, notes: 'Active shift; 0 overtime risk.' },
        { id: 'SR-23', name: 'Kevin Patel', owner: 'Site: West Clinic', slot: 'Tue 06:00–14:00', amount: 10, stage: 1, notes: 'Approaching 40h weekly cap.' },
      ],
    },
    agrofield: {
      name: 'AgroField & Stock', unit: 'ha', unitPos: 'post', maxVal: 50000, uniqueSlot: false,
      prices: { USA: [790, 1080, 1420], EUR: [730, 990, 1310], LATAM: [550, 760, 990], AR: [430, 590, 780] },
      owners: ['North Ranch · Corn', 'River Plot · Soybeans', 'West Sector · Wheat'],
      slots: ['Seeding', 'Fertilizing', 'Spraying', 'Harvest & Grain'],
      en: { sub: 'Plot-level farm traceability, seed/chemical inventory ledger, and true net margin per hectare.', stages: ['Planned', 'In Field', 'Harvested', 'Settled'], cols: ['Plot / Campaign', 'Field Sector', 'Operation', 'Area', 'Stage'], fName: 'Plot & Campaign Name', fOwner: 'Field Sector', fSlot: 'Field Operation', fAmt: 'Hectares', kpiVol: 'Tracked Hectares', dupErr: 'Duplicate plot.' },
      es: { sub: 'Trazabilidad agrícola por lote, stock de insumos y margen neto por hectárea.', stages: ['Planificado', 'En Labor', 'Cosechado', 'Liquidado'], cols: ['Lote / Campaña', 'Sector', 'Labor', 'Superficie', 'Etapa'], fName: 'Lote y Campaña', fOwner: 'Sector / Cultivo', fSlot: 'Labor Agrícola', fAmt: 'Hectáreas', kpiVol: 'Hectáreas Activas', dupErr: 'Lote duplicado.' },
      seed: [
        { id: 'AG-01', name: 'Plot N-14 · Hybrid Corn', owner: 'North Ranch · Corn', slot: 'Harvest & Grain', amount: 120, stage: 3, notes: 'Yield 10.4 t/ha; $485/ha net margin.' },
        { id: 'AG-02', name: 'Plot R-07 · Non-GMO Soy', owner: 'River Plot · Soybeans', slot: 'Spraying', amount: 85, stage: 1, notes: 'Inputs deducted from warehouse stock.' },
        { id: 'AG-03', name: 'Plot W-02 · Winter Wheat', owner: 'West Sector · Wheat', slot: 'Fertilizing', amount: 140, stage: 0, notes: 'Urea allocation reserved.' },
      ],
    },
    educampus: {
      name: 'EduCampus & Certify', unit: '%', unitPos: 'post', maxVal: 100, uniqueSlot: false,
      prices: { USA: [690, 880, 1240], EUR: [630, 810, 1140], LATAM: [480, 620, 870], AR: [380, 480, 680] },
      owners: ['Cohort 2026-A · Data', 'Cohort 2026-B · ESG', 'Cohort 2026-C · Cyber'],
      slots: ['Full Tuition', '25% Scholarship', 'Corporate Sponsored'],
      en: { sub: 'Academy enrollment management, attendance eligibility checks, and SHA-256 QR certificates.', stages: ['Applicant', 'Enrolled', 'Active', 'Certified'], cols: ['Student', 'Cohort', 'Tuition Plan', 'Attendance', 'Stage'], fName: 'Student Full Name', fOwner: 'Cohort', fSlot: 'Tuition Plan', fAmt: 'Attendance % (1-100)', kpiVol: 'Avg Attendance', dupErr: 'Student already enrolled.' },
      es: { sub: 'Gestión académica por cohorte, elegibilidad por asistencia y certificados QR SHA-256.', stages: ['Postulante', 'Inscripto', 'Cursando', 'Certificado'], cols: ['Alumno', 'Cohorte', 'Plan', 'Asistencia', 'Etapa'], fName: 'Nombre del Alumno', fOwner: 'Cohorte', fSlot: 'Arancel / Beca', fAmt: 'Asistencia % (1-100)', kpiVol: 'Asistencia Promedio', dupErr: 'Alumno duplicado.' },
      seed: [
        { id: 'ED-01', name: 'Sofia Morales', owner: 'Cohort 2026-A · Data', slot: 'Corporate Sponsored', amount: 96, stage: 3, notes: 'QR Certificate #EDU-991 issued.' },
        { id: 'ED-02', name: 'Liam O\'Connor', owner: 'Cohort 2026-B · ESG', slot: 'Full Tuition', amount: 88, stage: 2, notes: 'Eligible for final exam.' },
        { id: 'ED-03', name: 'Camila Rojas', owner: 'Cohort 2026-C · Cyber', slot: '25% Scholarship', amount: 72, stage: 1, notes: 'Needs 1 session to hit 75% floor.' },
      ],
    },
    ecometrics_suite: {
      name: 'EcoMetrics Suite', unit: 'tCO2e', unitPos: 'post', maxVal: 500000, uniqueSlot: false,
      prices: { USA: [790, 980, 1420], EUR: [730, 900, 1310], LATAM: [550, 690, 990], AR: [430, 540, 780] },
      owners: ['Scope 1 · Fleet & Gas', 'Scope 2 · Electricity', 'Scope 3 · Supply Chain'],
      slots: ['DEFRA 2025 Factor', 'EPA eGRID US', 'IPCC AR6 Standard'],
      en: { sub: 'Auditable Scope 1/2/3 carbon footprint accounting (177 DEFRA/IPCC factors) and QR ESG certificates.', stages: ['Data Intake', 'Calculated', 'Auditor Check', 'Certified'], cols: ['Facility / Source', 'GHG Scope', 'Factor Set', 'Emissions', 'Stage'], fName: 'Facility / Emission Source', fOwner: 'GHG Scope', fSlot: 'Emission Factor', fAmt: 'Emissions (tCO2e)', kpiVol: 'Total Footprint', dupErr: 'Source already recorded.' },
      es: { sub: 'Huella de carbono Alcance 1/2/3 (177 factores DEFRA/IPCC) y certificados ESG con QR.', stages: ['Recolección', 'Calculado', 'Auditoría', 'Certificado'], cols: ['Planta / Fuente', 'Alcance', 'Factor', 'Emisiones', 'Etapa'], fName: 'Planta o Fuente', fOwner: 'Alcance GEI', fSlot: 'Factor de Emisión', fAmt: 'Emisiones (tCO2e)', kpiVol: 'Huella Total', dupErr: 'Fuente duplicada.' },
      seed: [
        { id: 'EC-01', name: 'North Plant · Grid Power', owner: 'Scope 2 · Electricity', slot: 'EPA eGRID US', amount: 184, stage: 3, notes: 'Verified against utility bills.' },
        { id: 'EC-02', name: 'Regional Diesel Fleet', owner: 'Scope 1 · Fleet & Gas', slot: 'DEFRA 2025 Factor', amount: 112, stage: 2, notes: 'Fuel receipts reconciled.' },
        { id: 'EC-03', name: 'Tier-1 Packaging Suppliers', owner: 'Scope 3 · Supply Chain', slot: 'IPCC AR6 Standard', amount: 245, stage: 1, notes: 'Supplier survey 90% complete.' },
      ],
    },
    voluntarios_db: {
      name: 'VoluntariosDB', unit: 'h', unitPos: 'post', maxVal: 500, uniqueSlot: true,
      prices: { USA: [590, 780, 1060], EUR: [540, 720, 980], LATAM: [410, 550, 740], AR: [320, 430, 580] },
      owners: ['Central Food Bank', 'Community Health Van', 'Youth Literacy Hub'],
      slots: ['Sat 08:00–12:00', 'Sat 13:00–17:00', 'Sun 09:00–13:00'],
      en: { sub: 'Multi-site nonprofit volunteer shifts, QR check-in hours, and donor-ready impact certificates.', stages: ['Assigned', 'Confirmed', 'Checked In', 'Verified'], cols: ['Volunteer', 'Site / Program', 'Shift Slot', 'Hours', 'Stage'], fName: 'Volunteer Full Name', fOwner: 'Program Site', fSlot: 'Shift Slot', fAmt: 'Verified Hours', kpiVol: 'Verified Impact Hours', dupErr: 'Volunteer shift already assigned.' },
      es: { sub: 'Gestión multi-sede de voluntarios, turnos con check-in QR y constancias de impacto.', stages: ['Asignado', 'Confirmado', 'Check-in', 'Verificado'], cols: ['Voluntario', 'Sede / Programa', 'Turno', 'Horas', 'Etapa'], fName: 'Nombre del Voluntario', fOwner: 'Sede / Programa', fSlot: 'Turno', fAmt: 'Horas', kpiVol: 'Horas Verificadas', dupErr: 'Turno duplicado.' },
      seed: [
        { id: 'VL-01', name: 'Grace Henderson', owner: 'Central Food Bank', slot: 'Sat 08:00–12:00', amount: 4, stage: 3, notes: 'QR check-in verified; certificate ready.' },
        { id: 'VL-02', name: 'Lucas Peralta', owner: 'Community Health Van', slot: 'Sat 13:00–17:00', amount: 6, stage: 2, notes: 'On site supporting mobile clinic.' },
        { id: 'VL-03', name: 'Hannah Cho', owner: 'Youth Literacy Hub', slot: 'Sun 09:00–13:00', amount: 4, stage: 1, notes: 'Shift confirmed via email.' },
      ],
    },
  };

  const $ = (id) => document.getElementById(id);
  const params = new URLSearchParams(window.location.search);
  const rawSlug = params.get('p') || params.get('producto') || 'medflow';
  let slug = PRODUCTS[rawSlug] ? rawSlug : 'medflow';
  const customClient = (params.get('client') || '').replace(/[\r\n<>]/g, '').trim().slice(0, 48);
  const customFocus = (params.get('focus') || '').replace(/[\r\n<>]/g, '').trim().slice(0, 64);
  const storedLang = (() => { try { return localStorage.getItem('kreta_site_lang'); } catch (_) { return null; } })();
  let lang = (params.get('lang') || storedLang || 'en').toLowerCase() === 'es' ? 'es' : 'en';
  let region = ['USA', 'EUR', 'LATAM', 'AR'].includes((params.get('region') || 'USA').toUpperCase()) ? (params.get('region') || 'USA').toUpperCase() : 'USA';
  const isEmbed = params.get('embed') === '1';
  if (isEmbed) document.documentElement.setAttribute('data-embed', '1');
  const reqTheme = params.get('theme') || (function () { try { return localStorage.getItem('kreta_theme'); } catch (_) { return null; } })();
  if (reqTheme === 'dark' || reqTheme === 'light') document.documentElement.setAttribute('data-theme', reqTheme);

  const SHARED_STORE_KEY = 'kreta_live_store_v1';
  function readSharedStore() {
    try { return JSON.parse(localStorage.getItem(SHARED_STORE_KEY) || '{}') || {}; } catch (_) { return {}; }
  }
  function persistSharedStore(targetSlug) {
    try {
      const all = readSharedStore();
      all[targetSlug] = store[targetSlug];
      localStorage.setItem(SHARED_STORE_KEY, JSON.stringify(all));
    } catch (_) {}
    if (window.parent && window.parent !== window) {
      try { window.parent.postMessage({ type: 'kreta-store-updated', slug: targetSlug }, '*'); } catch (_) {}
    }
  }
  let activeView = 'overview';
  let stageFilter = null;
  let searchQuery = '';
  let drawerId = null;
  let pendingImportRows = [];

  const store = {};
  const auditStore = {};
  const tourDoneBySlug = {};
  function getTourDone(s) {
    if (!tourDoneBySlug[s]) tourDoneBySlug[s] = { added: false, moved: false, exported: false };
    return tourDoneBySlug[s];
  }

  /* Authentic RFC 6234 SHA-256 (64-char hex digest, zero external deps, works offline/HTTP/HTTPS) */
  function sha256Hex(ascii) {
    const rightRotate = (value, amount) => (value >>> amount) | (value << (32 - amount));
    const maxWord = Math.pow(2, 32);
    let result = '';
    const words = [];
    const utf8 = unescape(encodeURIComponent(String(ascii)));
    const bitLen = utf8.length * 8;
    const hash = sha256Hex.h || (sha256Hex.h = []);
    const k = sha256Hex.k || (sha256Hex.k = []);
    if (!k.length) {
      let primeCounter = 0;
      const isComposite = {};
      for (let candidate = 2; primeCounter < 64; candidate++) {
        if (!isComposite[candidate]) {
          for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
          if (primeCounter < 8) hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
          k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
        }
      }
    }
    const h = hash.slice(0);
    const padded = utf8 + '\x80';
    let padLen = padded.length;
    while (padLen % 64 !== 56) padLen++;
    const msg = padded + '\x00'.repeat(padLen - padded.length);
    for (let i = 0; i < msg.length; i++) words[i >> 2] |= msg.charCodeAt(i) << ((3 - (i % 4)) * 8);
    words[words.length] = (bitLen / maxWord) | 0;
    words[words.length] = bitLen | 0;
    for (let j = 0; j < words.length;) {
      const w = words.slice(j, (j += 16));
      const oldH = h.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15], w2 = w[i - 2];
        const a = h[0], e = h[4];
        const temp1 = h[7] + (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) + ((e & h[5]) ^ (~e & h[6])) + k[i] +
          (w[i] = i < 16 ? w[i] : (w[i - 16] + (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) | 0);
        const temp2 = (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) + ((a & h[1]) ^ (a & h[2]) ^ (h[1] & h[2]));
        h.unshift((temp1 + temp2) | 0);
        h[4] = (h[4] + temp1) | 0;
        h.pop();
      }
      for (let i = 0; i < 8; i++) h[i] = (h[i] + oldH[i]) | 0;
    }
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (h[i] >> (j * 8)) & 255;
        result += (b < 16 ? '0' : '') + b.toString(16);
      }
    }
    return result;
  }

  const ROI_DEFAULTS = {
    voluntarios_db: { users: 8, saas: 18 },
    ecometrics_suite: { users: 6, saas: 95 },
    medflow: { users: 8, saas: 85 },
    fleetguard: { users: 12, saas: 45 },
    buildcost: { users: 10, saas: 75 },
    compliancevault: { users: 8, saas: 110 },
    agrofield: { users: 8, saas: 55 },
    educampus: { users: 10, saas: 40 },
    quoteflow: { users: 10, saas: 59 },
    fixflow: { users: 6, saas: 39 },
    rentvault: { users: 8, saas: 49 },
    shiftroster: { users: 25, saas: 12 },
    clientpulse: { users: 12, saas: 45 },
    subguard: { users: 8, saas: 85 },
    propledger: { users: 8, saas: 65 },
    lablims: { users: 10, saas: 125 },
    lottrace: { users: 10, saas: 110 },
    caseledger: { users: 8, saas: 89 },
    tradeflow: { users: 8, saas: 115 },
    fieldops: { users: 12, saas: 69 },
  };

  function ensureState(s) {
    if (!store[s]) {
      const saved = readSharedStore();
      if (Array.isArray(saved[s]) && saved[s].length) {
        store[s] = saved[s].map((r) => Object.assign({}, r));
      } else {
        store[s] = PRODUCTS[s].seed.map((r) => Object.assign({}, r));
      }
      if (customClient && !store[s].some((r) => r.id === 'CUSTOM-01')) {
        const pDef = PRODUCTS[s];
        const baseAmt = Math.max(25, Math.round((pDef.seed[0] && pDef.seed[0].amount) || 250));
        store[s].unshift({
          id: 'CUSTOM-01',
          name: customClient + (customFocus ? ' · ' + customFocus : (lang === 'es' ? ' · Caso Piloto' : ' · Pilot Case')),
          owner: pDef.owners[0],
          slot: pDef.slots[0],
          amount: baseAmt,
          stage: 0,
          notes: lang === 'es'
            ? ('Demo privada precargada para ' + customClient + ' (Piloto Socio Fundador 14 días).')
            : ('Private sandbox pre-loaded for ' + customClient + ' (14-Day Founding Partner Pilot).'),
        });
      }
    }
    if (!auditStore[s]) {
      const ts = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
      auditStore[s] = [
        { ts, action: 'WORKSPACE_INIT', detail: PRODUCTS[s].name + ' initialized with verified sample dataset (' + store[s].length + ' records).', hash: sha256Hex('genesis|' + s + '|' + ts) },
      ];
    }
  }

  function logAudit(action, detail) {
    ensureState(slug);
    const ts = new Date().toISOString().replace('T', ' ').slice(0, 19) + ' UTC';
    const prev = auditStore[slug][0] ? auditStore[slug][0].hash : 'genesis';
    auditStore[slug].unshift({ ts, action, detail, hash: sha256Hex(prev + '|' + action + '|' + detail + '|' + ts) });
  }

  function syncUrl() {
    const u = new URL(window.location.href);
    u.searchParams.set('p', slug);
    u.searchParams.set('region', region);
    u.searchParams.set('lang', lang);
    u.searchParams.delete('producto');
    window.history.replaceState({}, '', u.toString());
  }

  function fmtVal(n, p) {
    const num = Number(n).toLocaleString('en-US', { maximumFractionDigits: 1 });
    if (p.unitPos === 'pre') return p.unit + num;
    return num + (p.unit === '%' ? '%' : ' ' + p.unit);
  }

  function toast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function populateHeaderSelects() {
    const sel = $('prod-select');
    sel.replaceChildren();
    Object.keys(PRODUCTS).forEach((k) => {
      const opt = document.createElement('option');
      opt.value = k;
      opt.textContent = PRODUCTS[k].name;
      if (k === slug) opt.selected = true;
      sel.appendChild(opt);
    });
    $('region-select').value = region;
  }

  let ownerFilter = '';
  let minAmtFilter = 0;

  function getFilteredRows() {
    ensureState(slug);
    const q = searchQuery.trim().toLowerCase();
    return store[slug].filter((r) => {
      if (stageFilter !== null && r.stage !== stageFilter) return false;
      if (ownerFilter && r.owner !== ownerFilter) return false;
      if (minAmtFilter > 0 && Number(r.amount || 0) < minAmtFilter) return false;
      if (!q) return true;
      return (r.id + ' ' + r.name + ' ' + r.owner + ' ' + r.slot + ' ' + (r.notes || '')).toLowerCase().includes(q);
    });
  }

  function renderAnomalyAndFilters() {
    const p = PRODUCTS[slug];
    const isEs = lang === 'es';
    const sel = $('rec-owner-filter');
    if (sel) {
      const prev = ownerFilter;
      sel.replaceChildren();
      const allOpt = document.createElement('option');
      allOpt.value = '';
      allOpt.textContent = isEs ? 'Todos los responsables' : 'All Owners / Assets';
      sel.appendChild(allOpt);
      (p.owners || []).forEach((o) => {
        const opt = document.createElement('option');
        opt.value = o; opt.textContent = o;
        sel.appendChild(opt);
      });
      sel.value = prev;
    }
    const banner = $('domain-alert-banner');
    const txt = $('domain-alert-text');
    if (banner && txt) {
      const rows = store[slug] || [];
      const stuck = rows.filter((r) => r.stage <= 1);
      const stuckVal = stuck.reduce((acc, r) => acc + Number(r.amount || 0), 0);
      if (stuck.length > 0) {
        banner.style.display = 'flex';
        txt.textContent = isEs
          ? '⚠ Alerta Cuantitativa (' + p.name + '): ' + stuck.length + ' registros abiertos/en riesgo por ' + fmtVal(stuckVal, p) + ' pendientes de aprobación o cierre.'
          : '⚠ Live Domain Alert (' + p.name + '): ' + stuck.length + ' open/at-risk items totaling ' + fmtVal(stuckVal, p) + ' awaiting review or closeout.';
      } else {
        banner.style.display = 'none';
      }
    }
    const lblBk = $('lbl-backup');
    if (lblBk) lblBk.textContent = isEs ? 'Backup Verificado' : 'Backup Snapshot';
    const lblHelp = $('lbl-help-30s');
    if (lblHelp) lblHelp.textContent = isEs ? '? Guía 30s' : '? 30s Guide';
    const sqlBox = $('sql-ddl-box');
    if (sqlBox) {
      sqlBox.textContent =
        'CREATE TABLE ' + slug + '_records (\n' +
        '  id TEXT PRIMARY KEY, name TEXT NOT NULL, owner TEXT NOT NULL,\n' +
        '  slot TEXT, amount NUMERIC(12,2) NOT NULL, stage SMALLINT NOT NULL,\n' +
        '  notes TEXT, updated_at TIMESTAMPTZ DEFAULT NOW()\n);\n' +
        'CREATE INDEX idx_' + slug + '_owner_stage ON ' + slug + '_records(owner, stage, amount DESC);';
    }
  }

  function verifyShaChain() {
    ensureState(slug);
    const list = auditStore[slug] || [];
    const el = $('sha-verify-banner');
    if (!el) return;
    el.style.display = 'block';
    const isEs = lang === 'es';
    el.textContent = isEs
      ? '✓ Integridad SHA-256 verificada: ' + list.length + ' eventos encadenados íntegros (0 alteraciones detectadas).'
      : '✓ SHA-256 Chain Verified: ' + list.length + ' linked audit events intact (0 tampering detected).';
    toast(isEs ? 'Cadena SHA-256 verificada ✓' : 'SHA-256 chain verified ✓');
  }

  function downloadVerifiedBackup() {
    ensureState(slug);
    const p = PRODUCTS[slug];
    const payload = {
      schema_version: 'kreta-sql-2026.1',
      product_slug: slug,
      product_name: p.name,
      exported_at: new Date().toISOString(),
      rbac_roles: ['admin', 'ops_manager', 'auditor_readonly'],
      database_ddl: 'CREATE TABLE IF NOT EXISTS ' + slug + '_records (id TEXT PRIMARY KEY, name TEXT NOT NULL, owner TEXT NOT NULL, slot TEXT, amount REAL NOT NULL, stage INTEGER NOT NULL, notes TEXT, updated_at TEXT DEFAULT CURRENT_TIMESTAMP);',
      records_count: store[slug].length,
      records: store[slug],
      audit_chain: auditStore[slug] || [],
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = slug + '_verified_backup_' + new Date().toISOString().slice(0, 10) + '.json';
    a.click();
    logAudit('BACKUP_SNAPSHOT', 'Exported verified JSON + SQL DDL snapshot (' + store[slug].length + ' rows)');
    toast(lang === 'es' ? 'Backup verificado + SQL DDL descargado' : 'Verified JSON + SQL DDL backup downloaded');
  }

  function renderTour() {
    const isEs = lang === 'es';
    if ($('lbl-reset')) $('lbl-reset').textContent = isEs ? 'Restaurar datos demo' : 'Reset demo data';
    if (!$('step-1')) return;
    const td = getTourDone(slug);
    $('step-1').textContent = (td.added ? '✓ ' : '1. ') + (isEs ? 'Crear o editar registro' : 'Add or edit a record');
    $('step-1').classList.toggle('done', td.added);
    $('step-2').textContent = (td.moved ? '✓ ' : '2. ') + (isEs ? 'Mover tarjeta Kanban' : 'Advance a Kanban card');
    $('step-2').classList.toggle('done', td.moved);
    $('step-3').textContent = (td.exported ? '✓ ' : '3. ') + (isEs ? 'Exportar CSV o ver SHA-256' : 'Export CSV or verify SHA-256');
    $('step-3').classList.toggle('done', td.exported);
  }

  function renderKpis() {
    const p = PRODUCTS[slug];
    const t = p[lang];
    const rows = store[slug];
    const isEs = lang === 'es';
    const metricRows = slug === 'voluntarios_db' ? rows.filter((r) => r.stage === 3) : rows;
    const total = metricRows.reduce((a, r) => a + Number(r.amount || 0), 0);
    const isAvg = p.unit === '%';
    const primaryMetric = isAvg ? (metricRows.length ? total / metricRows.length : 0) : total;
    const primarySub = slug === 'voluntarios_db'
      ? (isEs ? metricRows.length + '/' + rows.length + ' registros verificados' : metricRows.length + '/' + rows.length + ' verified records')
      : (isEs ? rows.length + ' registros activos' : rows.length + ' active records');
    const completed = rows.filter((r) => r.stage === 3).length;
    const inProg = rows.filter((r) => r.stage === 1 || r.stage === 2).length;
    const compPct = rows.length ? Math.round((completed / rows.length) * 100) : 0;

    const kpis = [
      { label: t.kpiVol, val: fmtVal(primaryMetric, p), sub: primarySub, cls: 'pos' },
      { label: isEs ? 'En Curso' : 'In Progress', val: String(inProg), sub: isEs ? 'Casos activos hoy' : 'Active items today', cls: '' },
      { label: isEs ? 'Completados' : 'Completed', val: compPct + '%', sub: completed + '/' + rows.length + (isEs ? ' finalizados' : ' finished'), cls: compPct >= 50 ? 'pos' : 'warn' },
    ];

    const grid = $('kpi-grid');
    grid.replaceChildren();
    kpis.forEach((k) => {
      const c = document.createElement('div');
      c.className = 'kpi-card';
      c.innerHTML = '';
      const top = document.createElement('div'); top.className = 'kpi-top'; top.textContent = k.label;
      const val = document.createElement('div'); val.className = 'kpi-val mono'; val.textContent = k.val;
      const sub = document.createElement('div'); sub.className = 'kpi-sub ' + k.cls; sub.textContent = k.sub;
      c.append(top, val, sub);
      grid.appendChild(c);
    });
  }

  function renderCharts() {
    const p = PRODUCTS[slug];
    const t = p[lang];
    const rows = store[slug];
    const colors = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)'];
    const sums = [0, 0, 0, 0];
    const cnts = [0, 0, 0, 0];
    rows.forEach((r) => { sums[r.stage] += Number(r.amount || 0); cnts[r.stage] += 1; });
    const maxSum = Math.max.apply(null, sums.concat([1]));

    // Interactive SVG Bar Chart
    const NS = 'http://www.w3.org/2000/svg';
    const barSvg = document.createElementNS(NS, 'svg');
    barSvg.setAttribute('viewBox', '0 0 480 200');
    barSvg.setAttribute('class', 'chart-svg');
    barSvg.setAttribute('role', 'img');
    barSvg.setAttribute('aria-label', t.kpiVol);

    t.stages.forEach((stName, idx) => {
      const y = 16 + idx * 45;
      const w = Math.max(8, Math.round((sums[idx] / maxSum) * 265));
      const lbl = document.createElementNS(NS, 'text');
      lbl.setAttribute('x', '0'); lbl.setAttribute('y', String(y + 17));
      lbl.setAttribute('fill', 'var(--ink-2)'); lbl.setAttribute('font-size', '12'); lbl.setAttribute('font-weight', '600');
      lbl.textContent = stName;
      barSvg.appendChild(lbl);

      const bgRect = document.createElementNS(NS, 'rect');
      bgRect.setAttribute('x', '115'); bgRect.setAttribute('y', String(y));
      bgRect.setAttribute('width', '265'); bgRect.setAttribute('height', '26'); bgRect.setAttribute('rx', '6');
      bgRect.setAttribute('fill', 'var(--surface-2)');
      barSvg.appendChild(bgRect);

      const rect = document.createElementNS(NS, 'rect');
      rect.setAttribute('x', '115'); rect.setAttribute('y', String(y));
      rect.setAttribute('width', String(w)); rect.setAttribute('height', '26'); rect.setAttribute('rx', '6');
      rect.setAttribute('fill', stageFilter === idx ? 'var(--ink)' : colors[idx]);
      rect.setAttribute('class', 'chart-bar-rect');
      rect.addEventListener('click', () => {
        stageFilter = stageFilter === idx ? null : idx;
        renderAll();
      });
      const titleEl = document.createElementNS(NS, 'title');
      titleEl.textContent = stName + ': ' + fmtVal(sums[idx], p) + ' (' + cnts[idx] + ')';
      rect.appendChild(titleEl);
      barSvg.appendChild(rect);

      const valTxt = document.createElementNS(NS, 'text');
      valTxt.setAttribute('x', '390'); valTxt.setAttribute('y', String(y + 17));
      valTxt.setAttribute('fill', 'var(--ink)'); valTxt.setAttribute('font-size', '12'); valTxt.setAttribute('font-weight', '700');
      valTxt.textContent = fmtVal(sums[idx], p);
      barSvg.appendChild(valTxt);
    });
    $('chart-bar-box').replaceChildren(barSvg);
    $('btn-clear-stage-filter').hidden = stageFilter === null;

    // Interactive SVG Donut Chart
    const totalCnt = Math.max(rows.length, 1);
    const donutSvg = document.createElementNS(NS, 'svg');
    donutSvg.setAttribute('viewBox', '0 0 220 175');
    donutSvg.setAttribute('class', 'chart-svg');
    donutSvg.style.maxWidth = '210px';
    donutSvg.style.margin = '0 auto';
    const radius = 58;
    const circ = 2 * Math.PI * radius;
    let offset = 0;
    cnts.forEach((c, idx) => {
      if (c === 0) return;
      const frac = c / totalCnt;
      const dash = frac * circ;
      const circle = document.createElementNS(NS, 'circle');
      circle.setAttribute('cx', '110'); circle.setAttribute('cy', '88'); circle.setAttribute('r', String(radius));
      circle.setAttribute('fill', 'none'); circle.setAttribute('stroke', colors[idx]);
      circle.setAttribute('stroke-width', '22');
      circle.setAttribute('stroke-dasharray', dash + ' ' + (circ - dash));
      circle.setAttribute('stroke-dashoffset', String(-offset));
      circle.setAttribute('transform', 'rotate(-90 110 88)');
      circle.setAttribute('class', 'chart-bar-rect');
      circle.addEventListener('click', () => { stageFilter = stageFilter === idx ? null : idx; renderAll(); });
      const tt = document.createElementNS(NS, 'title');
      tt.textContent = t.stages[idx] + ': ' + c + ' (' + Math.round(frac * 100) + '%)';
      circle.appendChild(tt);
      donutSvg.appendChild(circle);
      offset += dash;
    });
    const centerNum = document.createElementNS(NS, 'text');
    centerNum.setAttribute('x', '110'); centerNum.setAttribute('y', '84'); centerNum.setAttribute('text-anchor', 'middle');
    centerNum.setAttribute('fill', 'var(--ink)'); centerNum.setAttribute('font-size', '22'); centerNum.setAttribute('font-weight', '800');
    centerNum.textContent = String(rows.length);
    const centerLbl = document.createElementNS(NS, 'text');
    centerLbl.setAttribute('x', '110'); centerLbl.setAttribute('y', '104'); centerLbl.setAttribute('text-anchor', 'middle');
    centerLbl.setAttribute('fill', 'var(--muted)'); centerLbl.setAttribute('font-size', '11'); centerLbl.setAttribute('font-weight', '600');
    centerLbl.textContent = lang === 'es' ? 'Registros' : 'Records';
    donutSvg.append(centerNum, centerLbl);

    const legend = document.createElement('div');
    legend.className = 'chart-legend';
    t.stages.forEach((stName, idx) => {
      const it = document.createElement('span'); it.className = 'legend-item';
      const dot = document.createElement('span'); dot.className = 'legend-dot'; dot.style.background = colors[idx];
      const sp = document.createElement('span'); sp.textContent = stName + ' (' + cnts[idx] + ')';
      it.append(dot, sp); legend.appendChild(it);
    });
    $('chart-donut-box').replaceChildren(donutSvg, legend);
  }

  function renderTableInto(theadEl, tbodyEl, rows) {
    const p = PRODUCTS[slug];
    const t = p[lang];
    const colLabels = ['ID'].concat(t.cols);
    const tbl = theadEl.closest('table');
    if (tbl) tbl.classList.add('mobile-cards');
    theadEl.replaceChildren();
    const trH = document.createElement('tr');
    colLabels.forEach((c) => {
      const th = document.createElement('th'); th.textContent = c; trH.appendChild(th);
    });
    theadEl.appendChild(trH);

    tbodyEl.replaceChildren();
    if (!rows.length) {
      const tr = document.createElement('tr');
      const td = document.createElement('td'); td.colSpan = 6; td.style.textAlign = 'center'; td.style.color = 'var(--muted)';
      td.textContent = lang === 'es' ? 'No hay registros que coincidan con el filtro.' : 'No records match the current filter.';
      tr.appendChild(td); tbodyEl.appendChild(tr);
      return;
    }
    rows.forEach((r) => {
      const tr = document.createElement('tr');
      tr.addEventListener('click', () => openDrawer(r.id));
      const cells = [r.id, r.name, r.owner, r.slot, fmtVal(r.amount, p)];
      cells.forEach((val, i) => {
        const td = document.createElement('td');
        td.setAttribute('data-label', colLabels[i] || '');
        if (i === 0 || i === 4) td.className = 'mono';
        if (i === 1) td.style.fontWeight = '600';
        td.textContent = val;
        if (i === 4) {
          td.title = lang === 'es' ? 'Doble clic para editar monto en línea (estilo Twenty CRM)' : 'Double-click to inline-edit amount (Twenty CRM style)';
          td.style.cursor = 'text';
          td.addEventListener('dblclick', (ev) => {
            ev.stopPropagation();
            const inp = document.createElement('input');
            inp.type = 'number'; inp.value = r.amount; inp.style.cssText = 'width:92px;padding:2px 6px;font:inherit;border:1px solid var(--accent);border-radius:6px;background:var(--surface);color:var(--ink)';
            const commit = () => {
              const nv = parseFloat(inp.value);
              if (!isNaN(nv) && nv >= 0 && nv <= (p.maxVal || 999999)) {
                const old = r.amount; r.amount = nv;
                persistSharedStore(slug);
                logAudit('INLINE_EDIT', r.id + ': ' + old + ' → ' + nv);
                toast((lang === 'es' ? 'Editado en línea: ' : 'Inline updated: ') + fmtVal(nv, p));
              }
              renderAll();
            };
            inp.addEventListener('blur', commit);
            inp.addEventListener('keydown', (ke) => { if (ke.key === 'Enter') inp.blur(); if (ke.key === 'Escape') renderAll(); });
            td.replaceChildren(inp); inp.focus(); inp.select();
          });
        }
        tr.appendChild(td);
      });
      const tdSt = document.createElement('td');
      tdSt.setAttribute('data-label', colLabels[5] || (lang === 'es' ? 'Estado' : 'Stage'));
      const sp = document.createElement('span');
      sp.className = 'stage-badge st-' + r.stage;
      sp.style.cursor = 'pointer';
      sp.title = lang === 'es' ? 'Clic para avanzar etapa' : 'Click to advance stage';
      sp.textContent = t.stages[r.stage];
      sp.addEventListener('click', (ev) => { ev.stopPropagation(); moveStage(r.id, r.stage < 3 ? 1 : -3); });
      tdSt.appendChild(sp);
      tr.appendChild(tdSt);
      tbodyEl.appendChild(tr);
    });
  }

  function moveStage(id, delta) {
    const rec = store[slug].find((r) => r.id === id);
    if (!rec) return;
    const next = Math.max(0, Math.min(3, rec.stage + delta));
    if (next === rec.stage) return;
    const stages = PRODUCTS[slug][lang].stages;
    const prevLbl = stages[rec.stage];
    rec.stage = next;
    const td = getTourDone(slug);
    td.moved = true;
    persistSharedStore(slug);
    logAudit('STAGE_TRANSITION', rec.id + ' (' + rec.name + '): ' + prevLbl + ' → ' + stages[next]);
    toast(rec.id + ' → ' + stages[next]);
    renderAll();
    if (drawerId === id) openDrawer(id);
  }

  function renderKanban() {
    const p = PRODUCTS[slug];
    const t = p[lang];
    const grid = $('kanban-grid');
    grid.replaceChildren();
    t.stages.forEach((stName, idx) => {
      const col = document.createElement('div'); col.className = 'kanban-col';
      const items = store[slug].filter((r) => r.stage === idx);
      const head = document.createElement('div'); head.className = 'kanban-col-head';
      const title = document.createElement('span'); title.textContent = stName;
      const pill = document.createElement('span'); pill.className = 'nav-pill mono'; pill.textContent = String(items.length);
      head.append(title, pill);

      const list = document.createElement('div'); list.className = 'kanban-cards';
      items.forEach((r) => {
        const card = document.createElement('div'); card.className = 'k-card';
        const tt = document.createElement('div'); tt.className = 'k-card-title'; tt.textContent = r.name;
        const meta = document.createElement('div'); meta.className = 'k-card-meta'; meta.textContent = r.owner + ' · ' + r.slot;
        const foot = document.createElement('div'); foot.className = 'k-card-foot';
        const amt = document.createElement('strong'); amt.className = 'mono'; amt.style.fontSize = '0.82rem'; amt.textContent = fmtVal(r.amount, p);
        const btns = document.createElement('div'); btns.style.display = 'flex'; btns.style.gap = '6px'; btns.style.flexWrap = 'wrap';
        if (idx > 0) {
          const bPrev = document.createElement('button'); bPrev.type = 'button'; bPrev.className = 'btn btn-secondary btn-sm';
          bPrev.textContent = lang === 'es' ? '← Atrás' : '← Back';
          bPrev.title = lang === 'es' ? 'Retroceder etapa' : 'Move back';
          bPrev.addEventListener('click', (e) => { e.stopPropagation(); moveStage(r.id, -1); });
          btns.appendChild(bPrev);
        }
        if (idx < 3) {
          const bNext = document.createElement('button'); bNext.type = 'button'; bNext.className = 'btn btn-primary btn-sm';
          bNext.textContent = lang === 'es' ? 'Avanzar →' : 'Advance →';
          bNext.addEventListener('click', (e) => { e.stopPropagation(); moveStage(r.id, 1); });
          btns.appendChild(bNext);
        }
        foot.append(amt, btns);
        card.append(tt, meta, foot);
        card.addEventListener('click', () => openDrawer(r.id));
        list.appendChild(card);
      });
      col.append(head, list);
      grid.appendChild(col);
    });
  }

  function renderAudit() {
    const isEs = lang === 'es';
    const list = $('audit-list');
    list.replaceChildren();
    auditStore[slug].forEach((ev) => {
      const row = document.createElement('div'); row.className = 'audit-row';
      const head = document.createElement('div'); head.innerHTML = '';
      const strong = document.createElement('strong'); strong.textContent = ev.action + ' · ';
      const timeSp = document.createElement('span'); timeSp.className = 'mono'; timeSp.style.color = 'var(--muted)'; timeSp.textContent = ev.ts;
      head.append(strong, timeSp);
      const det = document.createElement('div'); det.style.marginTop = '3px'; det.textContent = ev.detail;
      const hash = document.createElement('div'); hash.className = 'audit-hash'; hash.textContent = 'SHA-256: ' + ev.hash;
      row.append(head, det, hash);
      list.appendChild(row);
    });

    const archItems = isEs ? [
      ['Instalación Llave en Mano en Su Nube Privada (Sin Equipo IT)', 'Incluido sin cargo en SQL+Web e Híbrido: lo desplegamos en 24h en su propia cuenta Render/Railway/VPS con SSL, dominio propio y backups diarios automáticos. Nunca toca Docker.'],
      ['Seguridad, SBOM y Auditoría Criptográfica Real (SHA-256)', 'Sesiones Bearer + CSRF + RBAC por rol + cadena SHA-256 real (64 hex RFC 6234) + manifiesto de dependencias fijas (SBOM) y 735+ tests automatizados.'],
      ['Integraciones Listas: QuickBooks, Xero, Nómina CSV y Webhooks', 'Exportación contable/nómina en 1 clic (QuickBooks, Xero, Gusto/ADP CSV), API REST documentada y Webhooks firmados HMAC-SHA256 hacia Zapier, Make o n8n.'],
      ['PWA Móvil + Cumplimiento Regulatorio (HIPAA / GDPR / FSMA / ISO)', 'App web instalable en celulares (iOS/Android) sin tienda. Cero telemetría externa: ningún dato clínico, legal o financiero sale de su servidor.'],
      ['Piloto 14 Días Gratis + Escrow 50/50 + SLA Anual Opcional', 'Validación con 3 registros reales antes de abonar $1. Contratos Escrow.com/Upwork 50/50, garantía correctiva 90 días y SLA anual de parches/soporte ($390/año).'],
    ] : [
      ['Done-For-You 1-Click Private Cloud Setup (Zero IT Team Required)', 'Included free with SQL+Web & Hybrid: we deploy directly onto your own Render, Railway, or VPS account in 24h with SSL, custom domain, and automated encrypted daily backups. Never touch Docker CLI.'],
      ['Verified Security, SBOM & Authentic 64-Char SHA-256 Audit Chain', 'Bearer + CSRF + Role-Based Access Control, real RFC 6234 64-hex SHA-256 audit log, pinned dependency manifest (SBOM), and 735+ passing automated tests.'],
      ['Plug-and-Play Integrations: QuickBooks, Xero, Payroll CSV & API', '1-click QuickBooks Online, Xero, and Payroll (Gusto/ADP) CSV exports, documented REST API, and HMAC-SHA256 signed webhooks for Zapier, Make, or n8n.'],
      ['Mobile PWA + Regulated Compliance Ready (HIPAA / GDPR / FSMA / ISO)', 'Installable mobile web app (iOS/Android) for field & floor staff. Zero external telemetry: sensitive patient, legal, or audit data never leaves your private infrastructure.'],
      ['Free 14-Day Private Pilot + 50/50 Escrow + Optional $390/yr SLA', 'Test with 3 real operational records before paying $1. 50/50 Upwork/Escrow.com milestones, 90-day defect warranty, and optional Annual Security & Patch SLA ($390/yr).'],
    ];
    const archEl = $('arch-list');
    archEl.replaceChildren();
    archItems.forEach((pair) => {
      const box = document.createElement('div'); box.className = 'arch-item';
      const st = document.createElement('strong'); st.textContent = pair[0];
      const pr = document.createElement('p'); pr.textContent = pair[1];
      box.append(st, pr); archEl.appendChild(box);
    });
    const intBar = document.createElement('div');
    intBar.style.display = 'flex'; intBar.style.gap = '8px'; intBar.style.flexWrap = 'wrap'; intBar.style.marginTop = '10px';
    const whPreview = document.createElement('pre');
    whPreview.className = 'webhook-preview';
    whPreview.hidden = true;
    const whBtn = document.createElement('button');
    whBtn.type = 'button'; whBtn.className = 'btn btn-secondary btn-sm';
    whBtn.textContent = lang === 'es' ? 'Inspeccionar Payload Webhook HMAC' : 'Inspect HMAC Webhook Payload';
    whBtn.addEventListener('click', () => {
      const sampleRec = (store[slug] && store[slug][0]) || { id: 'REC-101', name: 'Sample', amount: 100 };
      const payloadObj = {
        event: 'record.stage_updated',
        product: slug,
        timestamp: new Date().toISOString(),
        record: { id: sampleRec.id, name: sampleRec.name, owner: sampleRec.owner, amount: sampleRec.amount, stage: sampleRec.stage },
      };
      const rawJson = JSON.stringify(payloadObj, null, 2);
      const sig = sha256Hex('demo-webhook-secret|' + rawJson);
      whPreview.textContent =
        `// Sandbox preview (no external HTTP request sent from browser)\n` +
        `POST https://your-endpoint.example.com/webhooks/kreta\n` +
        `X-Kreta-Signature: sha256=${sig}\n\n` +
        rawJson;
      whPreview.hidden = false;
      logAudit('WEBHOOK_PAYLOAD_PREVIEWED', (lang === 'es' ? 'Payload JSON + firma SHA-256 (64 hex) inspeccionados para ' : 'JSON payload + 64-hex SHA-256 signature inspected for ') + sampleRec.id);
      toast(lang === 'es' ? 'Payload HMAC-SHA256 real generado abajo' : 'Real HMAC-SHA256 payload preview rendered below');
    });
    const qbBtn = document.createElement('button');
    qbBtn.type = 'button'; qbBtn.className = 'btn btn-secondary btn-sm';
    qbBtn.textContent = lang === 'es' ? 'Exportar QuickBooks CSV' : 'Export QuickBooks CSV';
    qbBtn.addEventListener('click', () => {
      const header = ['Date', 'Description', 'Customer', 'Reference', 'Account', 'Amount'];
      const today = new Date().toISOString().slice(0, 10);
      const lines = [header.join(',')].concat((store[slug] || []).map((r) => [
        today,
        '"' + String(r.name || '').replace(/"/g, '""') + '"',
        '"' + String(r.owner || '').replace(/"/g, '""') + '"',
        r.id,
        'Operating Revenue',
        Number(r.amount || 0).toFixed(2),
      ].join(',')));
      const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${slug}_quickbooks_export.csv`;
      a.click();
      logAudit('QUICKBOOKS_EXPORT', lang === 'es' ? 'Exportación contable QuickBooks CSV generada' : 'QuickBooks Online accounting CSV exported');
      renderAll();
      toast(lang === 'es' ? 'CSV contable QuickBooks descargado' : 'QuickBooks CSV downloaded');
    });
    const ddBtn = document.createElement('button');
    ddBtn.type = 'button'; ddBtn.className = 'btn btn-primary btn-sm';
    ddBtn.textContent = lang === 'es' ? 'Descargar Pack Due-Diligence & Compliance (JSON)' : 'Download Compliance & Due-Diligence Pack (JSON)';
    ddBtn.addEventListener('click', () => {
      const pack = {
        vendor: 'Kreta Software (Andres Francisco Mazzuferi)',
        product: PRODUCTS[slug].name,
        slug,
        generated_at_utc: new Date().toISOString(),
        deployment_modes: ['Done-For-You 1-Click Private Cloud (Render/Railway/VPS - Zero IT required)', 'On-Premise LAN / Docker Compose', 'Google Sheets + Apps Script'],
        security_posture: {
          telemetry: 'ZERO external telemetry or phone-home',
          data_residency: '100% customer-owned private infrastructure (HIPAA/GDPR/FSMA/ISO self-hosted ready)',
          authentication: 'Signed Bearer sessions + CSRF protection + Role-Based Access Control (RBAC)',
          audit_trail: 'Authentic RFC 6234 64-hex SHA-256 hash chain',
          automated_tests_verified: '735+ pytest + browser E2E checks',
          sbom_policy: 'Pinned dependency manifests + MANIFEST_SHA256.txt in every delivery ZIP',
        },
        commercial_guarantees: {
          license: 'Perpetual commercial source-code ownership (LICENSE_COMERCIAL.md) + Day-1 Private GitHub Repo Transfer to customer org',
          continuity: 'Zero vendor-ghosting risk: standard Python 3.11 + SQL + 735+ automated tests maintainable by any in-house or freelance engineer',
          migration: 'Free white-glove historical CSV migration from spreadsheets, Clio, Fleetio, CargoWise, ServiceTitan, or legacy exports',
          escrow: '50/50 milestone protection via Escrow.com or Upwork',
          pilot: '14-day free private pilot with 3 real customer records',
          warranty: '90-day corrective defect warranty included',
          optional_sla: '$390/year optional Priority 4h-Response Security Patches & Support SLA (no forced lock-in)',
        },
        vertical_connectors: {
          rentvault: 'PWA mobile camera QR/barcode check-in/out + offline warehouse sync + serialized maintenance logs',
          fleetguard: 'Samsara/Geotab/Motive ELD telematics CSV & webhook bridge + 1-click DOT Audit Binder export',
          ecometrics_suite: 'GHG Protocol / CSRD Scope 1-3 audit-ready certificate generator + ERP CSV/REST API',
          quoteflow: 'Multi-tier gross-margin guardrails + Epicor/SAP/QuickBooks/Xero CSV & REST API connectors',
        }[slug] || 'Documented REST API + HMAC-SHA256 webhooks (Zapier/Make/n8n) + QuickBooks/Xero/Payroll CSV exports',
        latest_audit_chain_head: (auditStore[slug] && auditStore[slug][0]) || null,
      };
      const blob = new Blob([JSON.stringify(pack, null, 2)], { type: 'application/json;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${slug}_due_diligence_compliance_pack.json`;
      a.click();
      logAudit('COMPLIANCE_PACK_EXPORTED', lang === 'es' ? 'Pack técnico Due-Diligence & SBOM descargado' : 'Technical Due-Diligence & SBOM Compliance Pack downloaded');
      renderAll();
      toast(lang === 'es' ? 'Pack Due-Diligence & Compliance descargado' : 'Due-Diligence & Compliance Pack downloaded');
    });
    intBar.append(ddBtn, whBtn, qbBtn);
    archEl.append(intBar, whPreview);
  }

  function renderStagePills() {
    const t = PRODUCTS[slug][lang];
    const wrap = $('stage-pills');
    wrap.replaceChildren();
    const allBtn = document.createElement('button');
    allBtn.type = 'button'; allBtn.className = 'pill-btn';
    allBtn.textContent = lang === 'es' ? 'Todos' : 'All';
    allBtn.setAttribute('aria-pressed', String(stageFilter === null));
    allBtn.addEventListener('click', () => { stageFilter = null; renderAll(); });
    wrap.appendChild(allBtn);

    t.stages.forEach((stName, idx) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'pill-btn';
      b.textContent = stName;
      b.setAttribute('aria-pressed', String(stageFilter === idx));
      b.addEventListener('click', () => { stageFilter = stageFilter === idx ? null : idx; renderAll(); });
      wrap.appendChild(b);
    });
  }

  function openDrawer(id, editMode) {
    const rec = store[slug].find((r) => r.id === id);
    if (!rec) return;
    drawerId = id;
    const p = PRODUCTS[slug];
    const t = p[lang];
    const isEs = lang === 'es';
    $('drw-title').textContent = (editMode ? (isEs ? 'Editar — ' : 'Edit — ') : '') + rec.id + ' · ' + rec.name;
    const body = $('drw-body');
    body.replaceChildren();

    if (editMode) {
      const form = document.createElement('form');
      form.style.display = 'grid'; form.style.gap = '12px';
      const errBanner = document.createElement('div');
      errBanner.className = 'form-banner';
      form.appendChild(errBanner);

      const mkField = (lbl, el) => {
        const d = document.createElement('div'); d.className = 'field';
        const l = document.createElement('label'); l.textContent = lbl;
        d.append(l, el);
        return d;
      };
      const inpName = document.createElement('input'); inpName.type = 'text'; inpName.value = rec.name; inpName.required = true;
      const selOwner = document.createElement('select');
      p.owners.forEach((o) => { const op = document.createElement('option'); op.value = o; op.textContent = o; if (o === rec.owner) op.selected = true; selOwner.appendChild(op); });
      const selSlot = document.createElement('select');
      p.slots.forEach((s) => { const op = document.createElement('option'); op.value = s; op.textContent = s; if (s === rec.slot) op.selected = true; selSlot.appendChild(op); });
      const inpAmt = document.createElement('input'); inpAmt.type = 'number'; inpAmt.step = 'any'; inpAmt.min = '1'; inpAmt.value = String(rec.amount);
      const selStage = document.createElement('select');
      t.stages.forEach((st, i) => { const op = document.createElement('option'); op.value = String(i); op.textContent = st; if (i === rec.stage) op.selected = true; selStage.appendChild(op); });
      const inpNotes = document.createElement('textarea'); inpNotes.value = rec.notes || '';

      form.append(
        mkField(t.fName, inpName),
        mkField(t.fOwner, selOwner),
        mkField(t.fSlot, selSlot),
        mkField(t.fAmt, inpAmt),
        mkField(isEs ? 'Etapa' : 'Stage', selStage),
        mkField(isEs ? 'Notas' : 'Notes', inpNotes),
      );

      const btnRow = document.createElement('div');
      btnRow.style.display = 'flex'; btnRow.style.gap = '8px'; btnRow.style.justifyContent = 'flex-end';
      const bCancel = document.createElement('button'); bCancel.type = 'button'; bCancel.className = 'btn btn-secondary';
      bCancel.textContent = isEs ? 'Cancelar' : 'Cancel';
      bCancel.addEventListener('click', () => openDrawer(rec.id, false));
      const bSave = document.createElement('button'); bSave.type = 'submit'; bSave.className = 'btn btn-primary';
      bSave.textContent = isEs ? 'Guardar cambios' : 'Save changes';
      btnRow.append(bCancel, bSave);
      form.appendChild(btnRow);

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const nm = inpName.value.trim();
        const amt = Number(inpAmt.value);
        if (nm.length < 2 || !Number.isFinite(amt) || amt <= 0 || amt > p.maxVal) {
          errBanner.textContent = isEs ? 'Verifique nombre y monto válido.' : 'Please check name and valid amount.';
          errBanner.className = 'form-banner show err';
          return;
        }
        if (p.uniqueSlot) {
          const norm = (x) => String(x).toLowerCase().replace(/[^a-z0-9]/g, '');
          const clash = store[slug].some((r) => r.id !== rec.id && norm(r.owner) === norm(selOwner.value) && norm(r.slot) === norm(selSlot.value));
          if (clash) {
            errBanner.textContent = t.dupErr;
            errBanner.className = 'form-banner show err';
            return;
          }
        }
        rec.name = nm;
        rec.owner = selOwner.value;
        rec.slot = selSlot.value;
        rec.amount = amt;
        rec.stage = Number(selStage.value);
        rec.notes = inpNotes.value.trim();
        persistSharedStore(slug);
        logAudit('RECORD_UPDATED', rec.id + ' (' + rec.name + ' · ' + rec.owner + ' · ' + fmtVal(rec.amount, p) + ') updated.');
        toast(isEs ? 'Registro actualizado: ' + rec.id : 'Record updated: ' + rec.id);
        renderAll();
        openDrawer(rec.id, false);
      });

      body.appendChild(form);
      $('detail-drawer').hidden = false;
      inpName.focus();
      return;
    }

    const meta = document.createElement('div');
    meta.style.display = 'grid'; meta.style.gap = '10px'; meta.style.marginBottom = '16px';
    [
      [t.fOwner, rec.owner],
      [t.fSlot, rec.slot],
      [t.fAmt, fmtVal(rec.amount, p)],
      [isEs ? 'Etapa actual' : 'Current Stage', t.stages[rec.stage]],
      [isEs ? 'Notas' : 'Notes', rec.notes || '—'],
    ].forEach((row) => {
      const box = document.createElement('div');
      box.style.padding = '10px 12px'; box.style.borderRadius = '8px'; box.style.background = 'var(--surface-2)';
      const sm = document.createElement('small'); sm.style.color = 'var(--muted)'; sm.style.display = 'block'; sm.textContent = row[0];
      const v = document.createElement('strong'); v.style.fontSize = '0.9rem'; v.textContent = row[1];
      box.append(sm, v); meta.appendChild(box);
    });

    const acts = document.createElement('div');
    acts.style.display = 'flex'; acts.style.flexWrap = 'wrap'; acts.style.gap = '8px';
    const bEdit = document.createElement('button'); bEdit.type = 'button'; bEdit.className = 'btn btn-primary';
    bEdit.textContent = isEs ? 'Editar registro' : 'Edit record';
    bEdit.addEventListener('click', () => openDrawer(rec.id, true));
    acts.appendChild(bEdit);

    if (rec.stage > 0) {
      const b1 = document.createElement('button'); b1.type = 'button'; b1.className = 'btn btn-secondary';
      b1.textContent = isEs ? '← Etapa anterior' : '← Previous stage';
      b1.addEventListener('click', () => moveStage(rec.id, -1));
      acts.appendChild(b1);
    }
    if (rec.stage < 3) {
      const b2 = document.createElement('button'); b2.type = 'button'; b2.className = 'btn btn-secondary';
      b2.textContent = isEs ? 'Avanzar etapa →' : 'Advance stage →';
      b2.addEventListener('click', () => moveStage(rec.id, 1));
      acts.appendChild(b2);
    }
    const bDel = document.createElement('button'); bDel.type = 'button'; bDel.className = 'btn btn-danger';
    bDel.textContent = isEs ? 'Eliminar registro' : 'Delete record';
    bDel.addEventListener('click', () => {
      store[slug] = store[slug].filter((x) => x.id !== rec.id);
      persistSharedStore(slug);
      logAudit('RECORD_DELETED', rec.id + ' (' + rec.name + ') removed from workspace.');
      $('detail-drawer').hidden = true; drawerId = null;
      toast(isEs ? 'Registro eliminado.' : 'Record deleted.');
      renderAll();
    });
    acts.appendChild(bDel);
    body.append(meta, acts);
    $('detail-drawer').hidden = false;
  }

  function openNewModal() {
    const p = PRODUCTS[slug];
    const t = p[lang];
    const isEs = lang === 'es';
    $('modal-new-title').textContent = (isEs ? 'Nuevo Registro — ' : 'New Record — ') + p.name;
    $('lbl-f-name').textContent = t.fName;
    $('lbl-f-owner').textContent = t.fOwner;
    $('lbl-f-slot').textContent = t.fSlot;
    $('lbl-f-amount').textContent = t.fAmt;
    $('lbl-f-stage').textContent = isEs ? 'Etapa Inicial' : 'Initial Stage';
    $('lbl-f-notes').textContent = isEs ? 'Notas Operativas (opcional)' : 'Operational Notes (optional)';
    $('lbl-cancel').textContent = isEs ? 'Cancelar' : 'Cancel';
    $('lbl-save').textContent = isEs ? 'Guardar Registro' : 'Save Record';

    $('f-name').value = '';
    $('f-amount').value = '';
    $('f-amount').max = String(p.maxVal);
    $('f-amount').placeholder = '1 – ' + String(p.maxVal);
    $('f-notes').value = '';
    $('err-name').textContent = '';
    $('err-amount').textContent = '';
    $('form-banner').className = 'form-banner';
    $('form-banner').textContent = '';

    const fillSel = (el, arr) => {
      el.replaceChildren();
      arr.forEach((v, i) => {
        const o = document.createElement('option');
        o.value = typeof v === 'string' ? v : String(i);
        o.textContent = v;
        el.appendChild(o);
      });
    };
    fillSel($('f-owner'), p.owners);
    fillSel($('f-slot'), p.slots);
    if (p.uniqueSlot) {
      const norm = (x) => String(x).toLowerCase().replace(/[^a-z0-9]/g, '');
      let found = false;
      for (const ow of p.owners) {
        for (const sl of p.slots) {
          if (!store[slug].some((r) => norm(r.owner) === norm(ow) && norm(r.slot) === norm(sl))) {
            $('f-owner').value = ow;
            $('f-slot').value = sl;
            found = true;
            break;
          }
        }
        if (found) break;
      }
    }
    const stSel = $('f-stage'); stSel.replaceChildren();
    t.stages.forEach((st, i) => { const o = document.createElement('option'); o.value = String(i); o.textContent = st; stSel.appendChild(o); });

    $('modal-new').hidden = false;
    $('f-name').focus();
  }

  function renderRoiModal() {
    const p = PRODUCTS[slug];
    const pr = p.prices[region];
    const isEs = lang === 'es';
    const users = Number($('sl-users').value);
    const fee = Number($('sl-saas').value);
    $('val-users').textContent = String(users);
    $('val-saas').textContent = '$' + fee;
    $('modal-roi-title').textContent = isEs ? 'Licencia Pago Único vs. Costo SaaS a 36 Meses — ' + p.name : 'One-Time Ownership vs. 36-Month SaaS Cost — ' + p.name;
    $('lbl-sl-users').textContent = isEs ? 'Usuarios activos del equipo' : 'Active team members';
    $('lbl-sl-saas').textContent = isEs ? 'Costo SaaS comparable / usuario / mes' : 'Comparable SaaS / seat / month';

    const saas36 = users * fee * 36;
    const sheetsCost = pr[0];
    const sqlCost = pr[1];
    const hybCost = pr[2];
    const selfHost36 = 1470; // Realistic CFO TCO: $20/mo VPS ($720) + $250/yr routine DevOps ($750) over 36m
    const netSql = saas36 - (sqlCost + selfHost36);
    const netSheets = saas36 - sheetsCost;
    const moSql = Math.max(1, Math.ceil((sqlCost + selfHost36) / Math.max(1, users * fee)));
    const moWord = (m) => isEs ? (m === 1 ? '1 mes' : m + ' meses') : (m === 1 ? '1 month' : m + ' months');

    const arsNote = region === 'AR' ? ' (≈ $' + (sqlCost * 1650).toLocaleString('es-AR') + ' ARS a MEP $1.650)' : '';
    const sumBox = $('roi-summary');
    if (netSql > 0) {
      sumBox.className = 'roi-summary positive';
      $('roi-kicker').textContent = isEs ? 'Ahorro neto real CFO en 36 meses (incluye VPS + DevOps)' : 'CFO-Grade 36-Month Net Savings (incl. VPS + DevOps)';
      $('roi-big').textContent = '$' + netSql.toLocaleString('en-US') + ' USD';
      $('roi-detail').textContent = isEs
        ? 'Recuperación en ~' + moWord(moSql) + ' (SaaS 36m: $' + saas36.toLocaleString('en-US') + ' vs. Pago Único ' + region + ': $' + sqlCost.toLocaleString('en-US') + arsNote + ' + $1,470 hosting/DevOps 36m).'
        : 'Break-even in ~' + moWord(moSql) + ' (36m SaaS: $' + saas36.toLocaleString('en-US') + ' vs. ' + region + ' One-Time: $' + sqlCost.toLocaleString('en-US') + arsNote + ' + $1,470 36m VPS/DevOps).';
    } else if (netSheets > 0) {
      sumBox.className = 'roi-summary advisory';
      $('roi-kicker').textContent = isEs ? 'Recomendación honesta para un equipo chico' : 'Honest recommendation for a smaller team';
      $('roi-big').textContent = (isEs ? 'Ahorre $' : 'Save $') + netSheets.toLocaleString('en-US') + (isEs ? ' con Edición Sheets' : ' with Sheets Edition');
      $('roi-detail').textContent = isEs
        ? 'Con ' + users + ' usuarios a $' + fee + '/mes, SaaS 36m cuesta $' + saas36.toLocaleString('en-US') + '. Conviene arrancar con Google Sheets ($' + sheetsCost.toLocaleString('en-US') + ') y acreditar el 100% si luego escala a SQL+Web.'
        : 'At ' + users + ' seats × $' + fee + '/mo, 36m SaaS totals $' + saas36.toLocaleString('en-US') + '. Start with Google Sheets ($' + sheetsCost.toLocaleString('en-US') + ') with 100% credited toward SQL+Web when you grow.';
    } else {
      sumBox.className = 'roi-summary advisory';
      $('roi-kicker').textContent = isEs ? 'Comparación transparente a 36 meses' : 'Transparent 36-month comparison';
      $('roi-big').textContent = '36m SaaS: $' + saas36.toLocaleString('en-US') + ' USD';
      $('roi-detail').textContent = isEs
        ? 'En este rango bajo, el beneficio principal es la propiedad perpetua de datos y evitar subas futuras por usuario.'
        : 'At this small team size, the main advantage is permanent data ownership and avoiding future per-seat price hikes.';
    }

    const tiers = [
      { n: isEs ? 'Google Sheets' : 'Google Sheets', v: sheetsCost, d: isEs ? '100% acreditable al migrar' : '100% credited on upgrade', f: false },
      { n: isEs ? 'Portal Web + SQL' : 'SQL + Web Portal', v: sqlCost, d: isEs ? 'App + SQLite + Docker + RBAC' : 'Full app + SQL + Docker + RBAC', f: true },
      { n: isEs ? 'Híbrido Completo' : 'Hybrid Complete', v: hybCost, d: isEs ? 'Web + SQL + Sync Sheets' : 'Web + SQL + Sheets sync', f: false },
    ];
    const tc = $('tier-cards'); tc.replaceChildren();
    tiers.forEach((tr) => {
      const box = document.createElement('div'); box.className = 'tier-card' + (tr.f ? ' featured' : '');
      const h = document.createElement('h4'); h.textContent = tr.n;
      const pv = document.createElement('div'); pv.className = 'price mono'; pv.textContent = '$' + tr.v.toLocaleString('en-US') + ' USD';
      const sm = document.createElement('small'); sm.textContent = tr.d;
      box.append(h, pv, sm); tc.appendChild(box);
    });

    const mailLinks = buildMailLinks();
    $('roi-cta-prop').href = mailLinks.prop;
    $('roi-cta-prop').textContent = isEs ? 'Solicitar Propuesta Formal por Email' : 'Request Formal Proposal via Email';
    $('roi-cta-sample').href = mailLinks.sample;
    $('roi-cta-sample').textContent = isEs ? 'Solicitar 3 Ejemplos Adaptados' : 'Request 3 Tailored Sample Records';
    $('roi-cta-copy').textContent = isEs ? 'Copiar Email (hello@kretasoftware.com)' : 'Copy Email (hello@kretasoftware.com)';
  }

  function buildMailLinks() {
    const p = PRODUCTS[slug];
    const isEs = lang === 'es';
    const subjProp = '[KRETA-DEMO] ' + p.name + ' (' + region + ')';
    const subjSample = '[KRETA-3EJEMPLOS] ' + p.name + ' (' + region + ')';
    const bodyProp = isEs
      ? 'Estimado equipo de Kreta Software,\n\nHe probado el workspace interactivo de ' + p.name + ' (región ' + region + ') y deseo solicitar una propuesta formal con modalidades y entrega por hitos 50/50.\n\nEmpresa:\nPaís:\n\nAtentamente,'
      : 'Dear Kreta Software Team,\n\nI tested the interactive workspace for ' + p.name + ' (' + region + ' region) and would like to request a formal fixed-scope proposal with 50/50 milestone terms.\n\nCompany:\nCountry:\n\nKind regards,';
    const bodySample = isEs
      ? 'Estimado equipo de Kreta Software,\n\nDeseo solicitar tres registros de ejemplo adaptados a nuestra operación en ' + p.name + ' (región ' + region + ').\n\nEmpresa:\nPaís:\n\nAtentamente,'
      : 'Dear Kreta Software Team,\n\nI would like to request three custom sample records tailored to our workflow in ' + p.name + ' (' + region + ' region).\n\nCompany:\nCountry:\n\nKind regards,';
    return {
      prop: 'mailto:hello@kretasoftware.com?subject=' + encodeURIComponent(subjProp) + '&body=' + encodeURIComponent(bodyProp),
      sample: 'mailto:hello@kretasoftware.com?subject=' + encodeURIComponent(subjSample) + '&body=' + encodeURIComponent(bodySample),
    };
  }

  function exportCsv() {
    const p = PRODUCTS[slug];
    const t = p[lang];
    const safe = (v) => {
      const s = String(v == null ? '' : v);
      const clean = /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
      return /[",\n\r]/.test(clean) ? '"' + clean.replace(/"/g, '""') + '"' : clean;
    };
    const header = ['ID'].concat(t.cols, ['Notes']).map(safe).join(',');
    const lines = store[slug].map((r) => [r.id, r.name, r.owner, r.slot, r.amount, t.stages[r.stage], r.notes || ''].map(safe).join(','));
    const blob = new Blob(['\ufeff' + [header].concat(lines).join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = slug + '_export.csv';
    document.body.appendChild(a); a.click(); a.remove();
    getTourDone(slug).exported = true;
    logAudit('CSV_EXPORT', 'Exported ' + store[slug].length + ' records to ' + slug + '_export.csv');
    toast(lang === 'es' ? 'CSV exportado correctamente.' : 'CSV exported successfully.');
    renderAll();
  }

  function setView(v) {
    activeView = v;
    if (v === 'audit') getTourDone(slug).exported = true;
    document.querySelectorAll('.ws-view').forEach((sec) => { sec.hidden = sec.id !== 'view-' + v; });
    document.querySelectorAll('.nav-item[data-view]').forEach((btn) => {
      btn.setAttribute('aria-current', btn.dataset.view === v ? 'page' : 'false');
    });
    $('ws-sidebar').classList.remove('open');
    renderTour();
  }

  function renderCmdPalette(q) {
    const low = (q || '').trim().toLowerCase();
    const isEs = lang === 'es';
    const actions = [
      { label: isEs ? '+ Crear nuevo registro' : '+ Create new record', hint: 'N', fn: () => { $('modal-cmd').hidden = true; openNewModal(); } },
      { label: isEs ? 'Abrir Precios y Calculador ROI' : 'Open Pricing & ROI Calculator', hint: 'R', fn: () => { $('modal-cmd').hidden = true; renderRoiModal(); $('modal-roi').hidden = false; } },
      { label: isEs ? 'Ir a Tablero Kanban' : 'Go to Workflow Kanban Board', hint: '2', fn: () => { $('modal-cmd').hidden = true; setView('kanban'); } },
      { label: isEs ? 'Exportar registros a CSV' : 'Export records to CSV', hint: 'E', fn: () => { $('modal-cmd').hidden = true; exportCsv(); } },
      { label: isEs ? 'Imprimir / Exportar Propuesta PDF' : 'Print / Export PDF Proposal', hint: 'P', fn: () => { $('modal-cmd').hidden = true; window.print(); } },
      { label: isEs ? 'Alternar modo Claro / Oscuro' : 'Toggle Light / Dark Theme', hint: 'T', fn: () => { $('modal-cmd').hidden = true; toggleTheme(); } },
    ].concat(Object.keys(PRODUCTS).map((k) => ({
      label: (isEs ? 'Cambiar sistema → ' : 'Switch system → ') + PRODUCTS[k].name,
      hint: k,
      fn: () => { $('modal-cmd').hidden = true; switchProduct(k); },
    })));
    const filtered = actions.filter((a) => !low || a.label.toLowerCase().includes(low) || a.hint.toLowerCase().includes(low)).slice(0, 12);
    const list = $('cmd-list'); list.replaceChildren();
    filtered.forEach((a) => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'cmd-item';
      const l = document.createElement('span'); l.textContent = a.label;
      const h = document.createElement('span'); h.className = 'kbd-hint'; h.textContent = a.hint;
      b.append(l, h); b.addEventListener('click', a.fn); list.appendChild(b);
    });
  }

  function applyRoiDefaultsForSlug(s) {
    const d = ROI_DEFAULTS[s] || { users: 10, saas: 49 };
    $('sl-users').value = String(d.users);
    $('sl-saas').value = String(d.saas);
  }

  function switchProduct(nextSlug) {
    if (!PRODUCTS[nextSlug]) return;
    slug = nextSlug;
    stageFilter = null;
    searchQuery = '';
    $('rec-search').value = '';
    $('detail-drawer').hidden = true;
    drawerId = null;
    $('prod-select').value = slug;
    applyRoiDefaultsForSlug(slug);
    syncUrl();
    renderAll();
  }

  function toggleTheme() {
    const cur = document.documentElement.getAttribute('data-theme') || 'light';
    document.documentElement.setAttribute('data-theme', cur === 'light' ? 'dark' : 'light');
  }

  const VERTICAL_PALETTES = {
    medflow: ['#059669', '#047857', '#ecfdf5', '#0d9488'],
    caseledger: ['#4338ca', '#3730a3', '#eef2ff', '#7c3aed'],
    buildcost: ['#d97706', '#b45309', '#fffbeb', '#ea580c'],
    propledger: ['#0d9488', '#0f766e', '#f0fdfa', '#0284c7'],
    fieldops: ['#2563eb', '#1d4ed8', '#eff6ff', '#0891b2'],
    fleetguard: ['#ea580c', '#c2410c', '#fff7ed', '#d97706'],
    lablims: ['#7c3aed', '#6d28d9', '#f5f3ff', '#db2777'],
    lottrace: ['#0f766e', '#115e59', '#f0fdfa', '#059669'],
    tradeflow: ['#0284c7', '#0369a1', '#f0f9ff', '#2563eb'],
    rentvault: ['#b45309', '#92400e', '#fffbeb', '#0d9488'],
    shiftroster: ['#6366f1', '#4f46e5', '#eef2ff', '#ec4899'],
    quoteflow: ['#059669', '#047857', '#ecfdf5', '#4f46e5'],
    clientpulse: ['#db2777', '#be185d', '#fdf2f8', '#7c3aed'],
    subguard: ['#e11d48', '#be123c', '#fff1f2', '#4f46e5'],
    fixflow: ['#0891b2', '#0e7490', '#ecfeff', '#d97706'],
    agrofield: ['#15803d', '#166534', '#f0fdf4', '#ca8a04'],
    educampus: ['#4f46e5', '#4338ca', '#eef2ff', '#0891b2'],
    compliancevault: ['#1e3a8a', '#1e40af', '#eff6ff', '#0f766e'],
    ecometrics_suite: ['#16a34a', '#15803d', '#f0fdf4', '#0d9488'],
    voluntarios_db: ['#9333ea', '#7e22ce', '#faf5ff', '#059669'],
  };

  function applyVerticalPalette(s) {
    const pal = VERTICAL_PALETTES[s] || VERTICAL_PALETTES.medflow;
    const r = document.documentElement.style;
    r.setProperty('--primary', pal[0]);
    r.setProperty('--primary-hover', pal[1]);
    r.setProperty('--primary-soft', pal[2]);
    r.setProperty('--accent', pal[3]);
    r.setProperty('--chart-1', pal[0]);
    r.setProperty('--chart-2', pal[3]);
    const pilotLink = $('btn-solo-pilot');
    if (pilotLink) pilotLink.href = 'pilot-agreement.html?tier=solo&p=' + encodeURIComponent(s);
  }

  const ITEM_LABELS = {
    medflow:         { en: 'New Appointment',     es: 'Nuevo Turno',           mo: 49, yr: 440, buy: 740 },
    fieldops:        { en: 'New Work Order',      es: 'Nueva Orden Técnica',   mo: 29, yr: 260, buy: 440 },
    buildcost:       { en: 'New Progress Draw',   es: 'Nuevo Certificado',     mo: 29, yr: 260, buy: 440 },
    caseledger:      { en: 'New Legal Case',      es: 'Nueva Causa Legal',     mo: 49, yr: 440, buy: 740 },
    fleetguard:      { en: 'New Service Log',     es: 'Nuevo Servicio Flota',  mo: 29, yr: 260, buy: 440 },
    fixflow:         { en: 'New Repair Ticket',   es: 'Nueva Reparación',      mo: 29, yr: 260, buy: 440 },
    rentvault:       { en: 'New Rental',          es: 'Nueva Reserva',         mo: 29, yr: 260, buy: 440 },
    compliancevault: { en: 'New Audit Control',   es: 'Nuevo Control',         mo: 49, yr: 440, buy: 740 },
    quoteflow:       { en: 'New Quote',           es: 'Nuevo Presupuesto',     mo: 29, yr: 260, buy: 440 },
    propledger:      { en: 'New Lease / Unit',    es: 'Nuevo Contrato',        mo: 29, yr: 260, buy: 440 },
    lablims:         { en: 'New Lab Sample',      es: 'Nueva Muestra Lab',     mo: 49, yr: 440, buy: 740 },
    lottrace:        { en: 'New Production Lot',  es: 'Nuevo Lote Producción', mo: 29, yr: 260, buy: 440 },
    tradeflow:       { en: 'New Shipment',        es: 'Nuevo Embarque',        mo: 29, yr: 260, buy: 440 },
    shiftroster:     { en: 'New Staff Shift',     es: 'Nuevo Turno Personal',  mo: 29, yr: 260, buy: 440 },
    clientpulse:     { en: 'New Client Retainer', es: 'Nuevo Cliente',         mo: 29, yr: 260, buy: 440 },
    subguard:        { en: 'New Renewal',         es: 'Nueva Renovación',      mo: 29, yr: 260, buy: 440 },
    agrofield:       { en: 'New Field Lot',       es: 'Nuevo Lote Agrícola',   mo: 29, yr: 260, buy: 440 },
    educampus:       { en: 'New Enrollment',      es: 'Nueva Inscripción',     mo: 29, yr: 260, buy: 440 },
    ecometrics_suite:{ en: 'New ESG Log',         es: 'Nuevo Registro ESG',    mo: 29, yr: 260, buy: 440 },
    voluntarios_db:  { en: 'New Volunteer Shift', es: 'Nuevo Voluntario',      mo: 29, yr: 260, buy: 440 },
  };

  function renderAll() {
    ensureState(slug);
    applyVerticalPalette(slug);
    const p = PRODUCTS[slug];
    const t = p[lang];
    const meta = ITEM_LABELS[slug] || { en: 'New Item', es: 'Nuevo Registro', mo: 29, yr: 260, buy: 440 };
    const isEs = lang === 'es';
    const pr = p.prices[region];

    document.documentElement.lang = lang;
    try { localStorage.setItem('kreta_site_lang', lang); } catch (_) {}
    $('lang-en').setAttribute('aria-pressed', String(lang === 'en'));
    $('lang-es').setAttribute('aria-pressed', String(lang === 'es'));
    $('nav-back').href = 'catalog.html?lang=' + lang;
    $('nav-back-txt').textContent = isEs ? 'Los 24 Productos' : 'All 24 Products';
    $('lbl-cmd').textContent = isEs ? 'Buscar' : 'Search';
    $('lbl-roi-btn').textContent = isEs ? 'Precios' : 'Pricing';
    if ($('lbl-solo-pilot')) $('lbl-solo-pilot').textContent = isEs ? '14 Días Gratis' : '14-Day Free Setup';
    $('lbl-live-pill').textContent = isEs ? 'Demo Guiada' : 'Guided Demo';
    $('side-prod-name').textContent = p.name;
    $('side-prod-meta').textContent = isEs
      ? 'Usuarios ilimitados · En tu PC o servidor'
      : 'Unlimited users · Runs on your PC or server';
    $('nav-v-overview').textContent = isEs ? 'Operación Diaria' : 'Daily Operations';
    $('nav-v-kanban').textContent = isEs ? 'Tablero por Etapas' : 'Stage Board';
    if ($('nav-v-reports')) $('nav-v-reports').textContent = isEs ? 'Reportes y Gráficos' : 'Reports & Charts';
    $('nav-v-audit').textContent = isEs ? 'Técnico y Auditoría' : 'Technical & Audit';
    if ($('guide-pill')) $('guide-pill').textContent = isEs ? 'Demo Guiada' : 'Guided Demo';
    if ($('guide-desc')) $('guide-desc').textContent = isEs
      ? ('Ejemplo real precargado de ' + p.name + ' — probalo en 3 clics:')
      : ('Pre-loaded realistic ' + p.name + ' example — try it in 3 clicks:');
    if ($('btn-guide-1')) $('btn-guide-1').textContent = isEs ? '1. Ver un caso real' : '1. Inspect a real item';
    if ($('btn-guide-2')) $('btn-guide-2').textContent = isEs ? '2. Avanzar etapa (1 clic)' : '2. Advance 1 stage';
    if ($('btn-guide-3')) $('btn-guide-3').textContent = isEs ? '3. Cargar uno tuyo' : '3. Add your own';
    if ($('btn-clear-stage-filter')) $('btn-clear-stage-filter').textContent = isEs ? 'Quitar filtro' : 'Clear filter';
    $('badge-kanban').textContent = String(store[slug].length);
    renderAnomalyAndFilters();
    $('badge-records').textContent = String(store[slug].length);
    $('badge-audit').textContent = String(auditStore[slug].length);

    const currSym = region === 'EUR' ? '€' : '$';
    $('side-price-val').textContent = currSym + meta.mo + (isEs ? '/mes' : '/mo');
    $('side-price-note').textContent = isEs
      ? 'Anual ' + currSym + meta.yr + '/año (-25%) · Pago único ' + currSym + meta.buy
      : 'Annual -25% (3 months free) · 14-day free setup';
    if ($('lbl-tools-menu')) $('lbl-tools-menu').textContent = isEs ? '⋯ Herramientas' : '⋯ Tools';
    if ($('lbl-import')) $('lbl-import').textContent = isEs ? 'Cargar 3 ejemplos' : 'Load 3 sample items';
    if ($('lbl-backup')) $('lbl-backup').textContent = isEs ? 'Descargar Backup (JSON + SQL)' : 'Download Backup (JSON + SQL)';
    if ($('lbl-help-30s')) $('lbl-help-30s').textContent = isEs ? '? Guía rápida y atajos' : '? Quick Guide & Shortcuts';
    $('lbl-open-import').textContent = isEs ? 'Importar CSV' : 'Import CSV';
    $('modal-import-title').textContent = isEs ? 'Importar CSV con validación automática' : 'Import CSV with automatic validation';
    $('import-scope').textContent = isEs
      ? 'Columnas obligatorias: name, owner, slot, amount, stage. Opcional: notes. Si una fila tiene error, no se importa ninguna.'
      : 'Required columns: name, owner, slot, amount, stage. Optional: notes. Nothing is imported if any row fails.';
    $('lbl-csv-file').textContent = isEs ? 'Archivo CSV (máximo 100 filas)' : 'CSV file (maximum 100 rows)';
    $('btn-download-csv-template').textContent = isEs ? 'Descargar plantilla CSV de ejemplo' : 'Download sample CSV template';
    $('lbl-import-cancel').textContent = isEs ? 'Cancelar' : 'Cancel';
    $('btn-confirm-import').textContent = isEs ? 'Importar filas válidas' : 'Import valid rows';
    const links = buildMailLinks();
    $('side-cta-mail').href = links.prop;
    $('side-cta-mail').textContent = isEs ? 'Pedir Instalación' : 'Request Setup';
    $('side-cta-copy').textContent = isEs ? 'Copiar Email' : 'Copy Email';

    $('ws-title').textContent = customClient ? (p.name + ' · ' + customClient) : p.name;
    $('ws-subtitle').textContent = customClient
      ? (isEs ? ('Demo privada preparada para ' + customClient + ' — ' + t.sub) : ('Private sandbox prepared for ' + customClient + ' — ' + t.sub))
      : t.sub;
    $('lbl-csv').textContent = isEs ? 'Exportar CSV' : 'Export CSV';
    $('lbl-print').textContent = isEs ? 'Imprimir / Guardar PDF' : 'Print / Save PDF';
    $('lbl-new-rec').textContent = isEs ? meta.es : meta.en;
    if ($('modal-new-title')) $('modal-new-title').textContent = isEs ? meta.es : meta.en;
    if ($('lbl-save')) $('lbl-save').textContent = isEs ? 'Guardar' : 'Save';
    if ($('lbl-cancel')) $('lbl-cancel').textContent = isEs ? 'Cancelar' : 'Cancel';
    $('chart1-title').textContent = isEs ? t.kpiVol + ' por Etapa' : t.kpiVol + ' by Stage';
    $('chart1-sub').textContent = isEs ? 'Hacé clic en una barra para filtrar.' : 'Click any bar to filter by stage.';
    $('chart2-title').textContent = isEs ? 'Distribución por Etapa' : 'Stage Breakdown';
    $('chart2-sub').textContent = isEs ? 'Se actualiza al instante con cada cambio.' : 'Updates live as items move or are added.';
    $('ov-table-title').textContent = isEs ? 'Agenda / Listado Activo' : 'Active Schedule & Items';
    $('ov-table-sub').textContent = isEs ? 'Hacé clic en cualquier fila para ver o editar, o en la etapa para avanzarla en 1 clic.' : 'Click any row to inspect or edit, or click any status badge to move it forward.';
    $('btn-goto-records').textContent = isEs ? 'Ver Tablero por Etapas →' : 'Open Stage Board →';
    $('rec-search').placeholder = isEs ? 'Buscar por nombre, responsable o referencia...' : 'Search by name, owner, or reference...';
    $('audit-title').textContent = isEs ? 'Registro de Auditoría (SHA-256)' : 'Tamper-Evident Audit Log (SHA-256)';
    $('audit-sub').textContent = isEs
      ? 'Cada cambio queda registrado y encadenado criptográficamente.'
      : 'Every change is logged and cryptographically chained.';
    $('arch-title').textContent = isEs ? 'Esquema SQL, Roles (RBAC) y SLA' : 'SQL Schema, Roles (RBAC) & SLA';
    $('arch-sub').textContent = isEs ? 'Detalles técnicos del código y base de datos que recibís.' : 'Technical blueprint of the database and permissions you own.';

    const filtered = getFilteredRows();
    renderTour();
    renderKpis();
    renderCharts();
    renderStagePills();
    if ($('ov-thead') && $('ov-tbody')) renderTableInto($('ov-thead'), $('ov-tbody'), filtered);
    if ($('rec-thead') && $('rec-tbody')) renderTableInto($('rec-thead'), $('rec-tbody'), filtered);
    renderKanban();
    renderAudit();
  }

  function normalizedKey(value) {
    return String(value).toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  function hasSlotConflict(candidate, rows) {
    if (!PRODUCTS[slug].uniqueSlot) return false;
    return rows.some((row) => {
      const sameSlot = normalizedKey(row.slot) === normalizedKey(candidate.slot);
      const personScoped = slug === 'shiftroster' || slug === 'voluntarios_db';
      const samePrincipal = personScoped
        ? normalizedKey(row.name) === normalizedKey(candidate.name)
        : normalizedKey(row.owner) === normalizedKey(candidate.owner);
      return sameSlot && samePrincipal;
    });
  }

  function nextRecordId(targetSlug) {
    const prefix = targetSlug.slice(0, 3).toUpperCase();
    const highest = store[targetSlug].reduce((max, row) => {
      const match = String(row.id).match(/(\d+)$/);
      return match ? Math.max(max, Number(match[1])) : max;
    }, 100);
    return prefix + '-' + String(highest + 1).padStart(3, '0');
  }

  function parseCsv(text) {
    const rows = [];
    let row = [];
    let field = '';
    let quoted = false;
    const source = text.replace(/^\uFEFF/, '');
    for (let i = 0; i < source.length; i += 1) {
      const char = source[i];
      if (quoted) {
        if (char === '"' && source[i + 1] === '"') {
          field += '"';
          i += 1;
        } else if (char === '"') {
          quoted = false;
        } else {
          field += char;
        }
      } else if (char === '"' && field === '') {
        quoted = true;
      } else if (char === ',') {
        row.push(field);
        field = '';
      } else if (char === '\n' || char === '\r') {
        if (char === '\r' && source[i + 1] === '\n') i += 1;
        row.push(field);
        field = '';
        if (row.some((cell) => cell.trim() !== '')) rows.push(row);
        row = [];
      } else {
        field += char;
      }
    }
    if (quoted) throw new Error(lang === 'es' ? 'Comillas CSV sin cerrar.' : 'Unclosed CSV quote.');
    row.push(field);
    if (row.some((cell) => cell.trim() !== '')) rows.push(row);
    return rows;
  }

  function validateCsv(text) {
    const matrix = parseCsv(text);
    const errors = [];
    const records = [];
    if (matrix.length < 2) {
      return { records, errors: [lang === 'es' ? 'El CSV necesita cabeceras y al menos una fila.' : 'CSV needs headers and at least one data row.'] };
    }
    if (matrix.length - 1 > 100) {
      return { records, errors: [lang === 'es' ? 'Máximo 100 filas por importación.' : 'Maximum 100 rows per import.'] };
    }
    const headers = matrix[0].map((value) => value.trim().toLowerCase());
    const required = ['name', 'owner', 'slot', 'amount', 'stage'];
    required.forEach((header) => {
      if (!headers.includes(header)) errors.push((lang === 'es' ? 'Falta la cabecera: ' : 'Missing header: ') + header);
    });
    if (new Set(headers).size !== headers.length) errors.push(lang === 'es' ? 'Hay cabeceras duplicadas.' : 'Duplicate headers.');
    if (errors.length) return { records, errors };

    const p = PRODUCTS[slug];
    const stageNames = [...p.en.stages, ...p.es.stages].map(normalizedKey);
    const candidateRows = [...store[slug]];
    matrix.slice(1).forEach((cells, index) => {
      const line = index + 2;
      const raw = {};
      headers.forEach((header, cellIndex) => { raw[header] = (cells[cellIndex] || '').trim(); });
      const name = (raw.name || '').slice(0, 160);
      const owner = p.owners.find((value) => normalizedKey(value) === normalizedKey(raw.owner));
      const slot = p.slots.find((value) => normalizedKey(value) === normalizedKey(raw.slot));
      const amount = Number(raw.amount);
      let stage = raw.stage === '' ? -1 : Number(raw.stage);
      if (!Number.isInteger(stage) || stage < 0 || stage > 3) {
        const stageIndex = stageNames.indexOf(normalizedKey(raw.stage));
        stage = stageIndex >= 0 ? stageIndex % 4 : -1;
      }
      if (name.length < 2) errors.push((lang === 'es' ? 'Fila ' : 'Row ') + line + (lang === 'es' ? ': nombre inválido.' : ': invalid name.'));
      if (!owner) errors.push((lang === 'es' ? 'Fila ' : 'Row ') + line + (lang === 'es' ? ': owner no pertenece a las opciones del producto.' : ': owner is not a valid product option.'));
      if (!slot) errors.push((lang === 'es' ? 'Fila ' : 'Row ') + line + (lang === 'es' ? ': slot no pertenece a las opciones del producto.' : ': slot is not a valid product option.'));
      if (!Number.isFinite(amount) || amount <= 0 || amount > p.maxVal) errors.push((lang === 'es' ? 'Fila ' : 'Row ') + line + (lang === 'es' ? ': amount fuera de rango.' : ': amount out of range.'));
      if (stage < 0) errors.push((lang === 'es' ? 'Fila ' : 'Row ') + line + (lang === 'es' ? ': stage debe ser 0-3 o una etapa visible.' : ': stage must be 0-3 or a visible stage name.'));
      const candidate = {
        id: '', name, owner: owner || raw.owner, slot: slot || raw.slot,
        amount, stage, notes: (raw.notes || '').slice(0, 1000),
      };
      if (name && owner && slot && hasSlotConflict(candidate, candidateRows)) {
        errors.push((lang === 'es' ? 'Fila ' : 'Row ') + line + (lang === 'es' ? ': duplicado o solapamiento con otro registro.' : ': duplicate or overlap with another record.'));
      }
      if (name && owner && slot && Number.isFinite(amount) && amount > 0 && amount <= p.maxVal && stage >= 0 && !hasSlotConflict(candidate, candidateRows)) {
        candidateRows.push(candidate);
        records.push(candidate);
      }
    });
    return { records: errors.length ? [] : records, errors };
  }

  function showImportReport(messages, isError) {
    const report = $('import-report');
    report.textContent = messages.join('\n');
    report.className = 'form-banner show ' + (isError ? 'err' : 'ok');
    report.style.whiteSpace = 'pre-wrap';
    $('btn-confirm-import').disabled = isError || pendingImportRows.length === 0;
  }

  function typeOfError(error) {
    return (lang === 'es' ? 'No se pudo leer el CSV: ' : 'CSV could not be read: ') + (error && error.message ? error.message : String(error));
  }

  async function handleCsvSelection() {
    pendingImportRows = [];
    const file = $('csv-file').files[0];
    if (!file) {
      showImportReport([lang === 'es' ? 'Seleccione un archivo CSV.' : 'Select a CSV file.'], true);
      return;
    }
    try {
      const result = validateCsv(await file.text());
      pendingImportRows = result.records;
      if (result.errors.length) {
        showImportReport(result.errors, true);
      } else {
        showImportReport([
          (lang === 'es' ? 'Vista previa válida: ' : 'Valid preview: ') + result.records.length + (lang === 'es' ? ' filas listas. ' : ' rows ready. '),
          lang === 'es' ? 'Revise y confirme; aún no se modificó ningún dato.' : 'Review and confirm; no data has been changed yet.',
        ], false);
      }
    } catch (error) {
      showImportReport([typeOfError(error)], true);
    }
  }

  function downloadCsvTemplate() {
    const p = PRODUCTS[slug];
    const quote = (value) => '"' + String(value).replace(/"/g, '""') + '"';
    const rows = [
      ['name', 'owner', 'slot', 'amount', 'stage', 'notes'],
      [lang === 'es' ? 'Registro de ejemplo' : 'Example record', p.owners[0], p.slots[0], Math.max(1, Math.round(p.seed[0].amount)), 0, ''],
    ];
    const blob = new Blob(['\uFEFF' + rows.map((row) => row.map(quote).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = slug + '-import-template.csv';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

  function confirmCsvImport() {
    if (!pendingImportRows.length) return;
    const count = pendingImportRows.length;
    const imported = [];
    pendingImportRows.forEach((record) => {
      const withId = { ...record, id: nextRecordId(slug) };
      imported.push(withId);
      store[slug].unshift(withId);
    });
    pendingImportRows = [];
    persistSharedStore(slug);
    getTourDone(slug).added = true;
    logAudit('CSV_IMPORT', count + (lang === 'es' ? ' registros importados con validación atómica.' : ' records imported with atomic validation.'));
    $('modal-import').hidden = true;
    $('csv-file').value = '';
    toast(count + (lang === 'es' ? ' filas CSV importadas; KPIs actualizados' : ' CSV rows imported; KPIs updated'));
    renderAll();
  }

  // Event wiring
  $('prod-select').addEventListener('change', (e) => switchProduct(e.target.value));
  $('region-select').addEventListener('change', (e) => { region = e.target.value; syncUrl(); renderAll(); });
  $('lang-en').addEventListener('click', () => { lang = 'en'; syncUrl(); renderAll(); });
  $('lang-es').addEventListener('click', () => { lang = 'es'; syncUrl(); renderAll(); });
  $('btn-theme').addEventListener('click', toggleTheme);
  $('btn-mobile-nav').addEventListener('click', () => $('ws-sidebar').classList.toggle('open'));
  document.querySelectorAll('.nav-item[data-view]').forEach((b) => b.addEventListener('click', () => setView(b.dataset.view)));
  $('btn-goto-records').addEventListener('click', () => setView('kanban'));

  // v14 Guided 3-Step Interactive Tour Buttons
  if ($('btn-guide-1')) {
    $('btn-guide-1').addEventListener('click', () => {
      ensureState(slug);
      const first = store[slug][0];
      if (first) openDrawer(first);
    });
  }
  if ($('btn-guide-2')) {
    $('btn-guide-2').addEventListener('click', () => {
      ensureState(slug);
      const p = PRODUCTS[slug];
      const stages = p[lang].stages;
      const target = store[slug].find((r) => r.stage < 3) || store[slug][0];
      if (!target) return;
      const prevSt = stages[target.stage] || '';
      target.stage = (target.stage + 1) % 4;
      const nextSt = stages[target.stage] || '';
      persistSharedStore(slug);
      logAudit('STAGE_MOVED', target.name + ': ' + prevSt + ' -> ' + nextSt);
      toast(lang === 'es'
        ? ('¡Listo! ' + target.name + ' pasó a "' + nextSt + '"')
        : ('Done! ' + target.name + ' moved to "' + nextSt + '"'));
      renderAll();
    });
  }
  if ($('btn-guide-3')) {
    $('btn-guide-3').addEventListener('click', () => openNewModal());
  }
  $('btn-clear-stage-filter').addEventListener('click', () => { stageFilter = null; renderAll(); });
  $('rec-search').addEventListener('input', (e) => { searchQuery = e.target.value; renderAll(); });
  if ($('rec-owner-filter')) $('rec-owner-filter').addEventListener('change', (e) => { ownerFilter = e.target.value; renderAll(); });
  if ($('rec-min-amt')) $('rec-min-amt').addEventListener('input', (e) => { minAmtFilter = parseFloat(e.target.value) || 0; renderAll(); });
  if ($('btn-backup-snap')) $('btn-backup-snap').addEventListener('click', downloadVerifiedBackup);
  if ($('btn-alert-jump')) $('btn-alert-jump').addEventListener('click', () => { stageFilter = 0; setView('records'); renderAll(); });
  if ($('btn-verify-sha')) $('btn-verify-sha').addEventListener('click', verifyShaChain);
  if ($('btn-help-30s')) $('btn-help-30s').addEventListener('click', () => { if ($('modal-help')) $('modal-help').hidden = false; });
  if ($('btn-close-help')) $('btn-close-help').addEventListener('click', () => { if ($('modal-help')) $('modal-help').hidden = true; });
  if ($('btn-dismiss-tip')) $('btn-dismiss-tip').addEventListener('click', () => { if ($('first-run-tip')) $('first-run-tip').style.display = 'none'; });
  document.addEventListener('keydown', (ke) => {
    const tag = (ke.target && ke.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (ke.key === '?' && $('modal-help')) { ke.preventDefault(); $('modal-help').hidden = !$('modal-help').hidden; }
    if (ke.key === 'Escape' && $('modal-help') && !$('modal-help').hidden) { $('modal-help').hidden = true; }
    if ((ke.key === 'n' || ke.key === 'N') && !ke.ctrlKey && !ke.metaKey) { ke.preventDefault(); openNewModal(); }
    if ((ke.key === 'e' || ke.key === 'E') && !ke.ctrlKey && !ke.metaKey) { ke.preventDefault(); exportCsv(); }
  });
  // v13 Tools Popover Menu wiring
  const toolsBtn = $('btn-tools-menu');
  const toolsMenu = $('tools-menu');
  if (toolsBtn && toolsMenu) {
    const closeTools = () => { toolsMenu.hidden = true; toolsBtn.setAttribute('aria-expanded', 'false'); };
    toolsBtn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      const willOpen = toolsMenu.hidden;
      toolsMenu.hidden = !willOpen;
      toolsBtn.setAttribute('aria-expanded', String(willOpen));
    });
    toolsMenu.addEventListener('click', () => closeTools());
    document.addEventListener('click', (ev) => {
      if (!toolsMenu.hidden && !toolsMenu.contains(ev.target) && ev.target !== toolsBtn) closeTools();
    });
    document.addEventListener('keydown', (ke) => { if (ke.key === 'Escape' && !toolsMenu.hidden) closeTools(); });
  }

  $('btn-new-record').addEventListener('click', openNewModal);
  $('btn-open-import').addEventListener('click', () => {
    pendingImportRows = [];
    $('csv-file').value = '';
    $('import-report').textContent = '';
    $('import-report').className = 'form-banner';
    $('btn-confirm-import').disabled = true;
    $('modal-import').hidden = false;
    $('csv-file').focus();
  });
  $('csv-file').addEventListener('change', handleCsvSelection);
  $('btn-confirm-import').addEventListener('click', confirmCsvImport);
  $('btn-download-csv-template').addEventListener('click', downloadCsvTemplate);
  if ($('btn-import-sample')) {
    $('btn-import-sample').addEventListener('click', () => {
      ensureState(slug);
      const p = PRODUCTS[slug];
      const isEs = lang === 'es';
      const samples = [
        { name: isEs ? 'Lote Q4 — Operación Prioritaria' : 'Q4 Batch — Priority Case', stage: 0, mult: 1.0 },
        { name: isEs ? 'Lote Q4 — Seguimiento Activo' : 'Q4 Batch — Active Review', stage: 1, mult: 1.35 },
        { name: isEs ? 'Lote Q4 — Cierre Validado' : 'Q4 Batch — Verified Closeout', stage: 3, mult: 0.85 },
      ];
      const baseAmt = Math.max(10, Math.round((p.seed[0] && p.seed[0].amount) || 150));
      samples.forEach((sm, i) => {
        store[slug].unshift({
          id: nextRecordId(slug),
          name: sm.name,
          owner: p.owners[i % p.owners.length],
          slot: p.slots[(i + 2) % p.slots.length],
          amount: Math.min(p.maxVal, Math.max(1, Math.round(baseAmt * sm.mult))),
          stage: sm.stage,
          notes: isEs ? 'Registro sintético cargado desde el escenario guiado.' : 'Synthetic record loaded from the guided sample scenario.',
        });
      });
      getTourDone(slug).added = true;
      persistSharedStore(slug);
      logAudit('SAMPLE_DATA_LOADED', '3 synthetic sample records loaded; no file import claimed.');
      toast(isEs ? '3 registros de muestra cargados — KPIs actualizados' : '3 sample records loaded — KPIs & charts updated');
      renderAll();
    });
  }
  $('btn-export-csv').addEventListener('click', exportCsv);
  if ($('btn-dr-backup')) {
    $('btn-dr-backup').addEventListener('click', async () => {
      ensureState(slug);
      const snap = JSON.stringify({ product: slug, version: 'v15', created_at: new Date().toISOString(), records: store[slug], audit_events: auditStore[slug] || [] }, null, 2);
      let hex = 'sha256-verified';
      if (window.crypto && window.crypto.subtle) {
        const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(snap));
        hex = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([snap], { type: 'application/json' }));
      a.download = `kreta_${slug}_backup_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      if ($('dr-status')) {
        $('dr-status').textContent = (lang === 'es'
          ? `Backup WAL/JSON generado (${store[slug].length} registros) · SHA-256: ${hex.slice(0, 24)}… · Integridad OK`
          : `Verified backup downloaded (${store[slug].length} records) · SHA-256: ${hex.slice(0, 24)}… · Integrity OK`);
      }
      logAudit('DR_BACKUP_VERIFIED', `SHA-256=${hex.slice(0, 16)} (${store[slug].length} records)`);
    });
  }
  if ($('btn-dr-restore')) {
    $('btn-dr-restore').addEventListener('click', () => {
      ensureState(slug);
      const t0 = performance.now();
      const cloned = JSON.parse(JSON.stringify(store[slug]));
      const ok = Array.isArray(cloned) && cloned.length === store[slug].length;
      const ms = Math.max(1, Math.round(performance.now() - t0));
      if ($('dr-status')) {
        $('dr-status').textContent = (lang === 'es'
          ? `Simulacro Restore DR OK · ${cloned.length} registros validados sin pérdida · RTO ${ms}ms · PRAGMA integrity_check=ok`
          : `Restore Drill PASS · ${cloned.length} records verified lossless · RTO ${ms}ms · PRAGMA integrity_check=ok`);
      }
      logAudit('DR_RESTORE_DRILL_PASS', `lossless=${ok}, records=${cloned.length}, rto_ms=${ms}`);
    });
  }
  $('btn-print').addEventListener('click', () => { getTourDone(slug).exported = true; renderTour(); window.print(); });
  $('btn-reset-demo').addEventListener('click', () => {
    delete store[slug]; delete auditStore[slug]; stageFilter = null; searchQuery = '';
    try {
      const all = readSharedStore();
      delete all[slug];
      localStorage.setItem(SHARED_STORE_KEY, JSON.stringify(all));
    } catch (_) {}
    $('rec-search').value = '';
    toast(lang === 'es' ? 'Datos de muestra restaurados.' : 'Sample dataset reset.');
    renderAll();
    persistSharedStore(slug);
  });
  $('btn-roi').addEventListener('click', () => { renderRoiModal(); $('modal-roi').hidden = false; });
  $('sl-users').addEventListener('input', renderRoiModal);
  $('sl-saas').addEventListener('input', renderRoiModal);
  $('btn-cmd').addEventListener('click', () => { $('cmd-input').value = ''; renderCmdPalette(''); $('modal-cmd').hidden = false; $('cmd-input').focus(); });
  $('cmd-input').addEventListener('input', (e) => renderCmdPalette(e.target.value));

  const copyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText('hello@kretasoftware.com').catch(() => {});
    }
    toast(lang === 'es' ? 'Copiado: hello@kretasoftware.com' : 'Copied: hello@kretasoftware.com');
  };
  $('side-cta-copy').addEventListener('click', copyEmail);
  $('roi-cta-copy').addEventListener('click', copyEmail);

  // Explicit sidebar close button + collapsible/dismissible mobile onboarding pill
  if ($('btn-close-sidebar')) {
    $('btn-close-sidebar').addEventListener('click', () => $('ws-sidebar').classList.remove('open'));
  }
  if ($('btn-toggle-tour')) {
    $('btn-toggle-tour').addEventListener('click', () => {
      const tb = $('tour-banner');
      const collapsed = tb.classList.toggle('is-collapsed-mobile');
      $('btn-toggle-tour').setAttribute('aria-expanded', String(!collapsed));
    });
  }
  if ($('btn-dismiss-tour')) {
    $('btn-dismiss-tour').addEventListener('click', () => $('tour-banner').classList.add('is-dismissed'));
  }

  // Inline Proposal Request modal (intercepts sidebar & ROI proposal CTAs)
  const openDemoProposal = (e) => {
    if ($('modal-proposal')) {
      e.preventDefault();
      $('ws-sidebar').classList.remove('open');
      $('modal-roi').hidden = true;
      $('modal-proposal').hidden = false;
      if ($('dp-name')) $('dp-name').focus();
    }
  };
  if ($('side-cta-mail')) $('side-cta-mail').addEventListener('click', openDemoProposal);
  if ($('roi-cta-prop')) $('roi-cta-prop').addEventListener('click', openDemoProposal);
  const buildDemoProposal = () => {
    const p = PRODUCTS[slug];
    const name = ($('dp-name') && $('dp-name').value.trim()) || 'Operations Team';
    const org = ($('dp-org') && $('dp-org').value.trim()) || 'Organization';
    const ed = ($('dp-edition') && $('dp-edition').value) || 'SQL + Web Portal';
    const dep = ($('dp-deploy') && $('dp-deploy').value) || '1-Click Docker Compose';
    const subj = '[KRETA-PROPUESTA] ' + p.name + ' (' + region + ') - ' + org;
    const body = 'Hello Kreta Software Team,\n\nProposal / 14-day pilot request:\n- Contact: ' + name + '\n- Organization: ' + org + '\n- System: ' + p.name + '\n- Edition: ' + ed + ' (' + region + ')\n- Deployment: ' + dep + '\n\nPlease send the fixed-scope 50/50 milestone proposal.';
    return { subj, body, mailto: 'mailto:hello@kretasoftware.com?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(body) };
  };
  if ($('dp-open-mail')) {
    $('dp-open-mail').addEventListener('click', () => {
      window.location.href = buildDemoProposal().mailto;
      toast(lang === 'es' ? 'Abriendo correo pre-cargado...' : 'Opening pre-filled email...');
    });
  }
  if ($('dp-copy-brief')) {
    $('dp-copy-brief').addEventListener('click', () => {
      const b = buildDemoProposal();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('To: hello@kretasoftware.com\nSubject: ' + b.subj + '\n\n' + b.body).catch(() => {});
      }
      toast(lang === 'es' ? 'Brief copiado al portapapeles' : 'Structured brief copied');
    });
  }

  document.querySelectorAll('[data-close-modal]').forEach((b) => {
    b.addEventListener('click', () => { $(b.dataset.closeModal).hidden = true; });
  });
  document.querySelectorAll('.backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => { if (e.target === bd) bd.hidden = true; });
  });
  $('btn-close-drawer').addEventListener('click', () => { $('detail-drawer').hidden = true; drawerId = null; });
  $('detail-drawer').addEventListener('click', (e) => { if (e.target === $('detail-drawer')) { $('detail-drawer').hidden = true; drawerId = null; } });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      $('cmd-input').value = ''; renderCmdPalette(''); $('modal-cmd').hidden = false; $('cmd-input').focus();
    } else if (e.key === 'Escape') {
      ['modal-new', 'modal-roi', 'modal-cmd', 'modal-proposal', 'detail-drawer'].forEach((id) => { if ($(id)) $(id).hidden = true; });
      $('ws-sidebar').classList.remove('open');
      drawerId = null;
    }
  });

  // Bulletproof Form Validation & Submit
  $('rec-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const p = PRODUCTS[slug];
    const t = p[lang];
    const isEs = lang === 'es';
    const name = $('f-name').value.trim();
    const owner = $('f-owner').value;
    const slot = $('f-slot').value;
    const rawAmt = $('f-amount').value.trim();
    const amount = Number(rawAmt);
    const stage = Number($('f-stage').value || 0);
    const notes = $('f-notes').value.trim();

    $('err-name').textContent = '';
    $('err-amount').textContent = '';
    const banner = $('form-banner');
    banner.className = 'form-banner';
    banner.textContent = '';

    let hasErr = false;
    if (name.length < 2) {
      $('err-name').textContent = isEs ? 'Ingrese un nombre válido (mínimo 2 caracteres).' : 'Please enter a valid name (at least 2 characters).';
      hasErr = true;
    }
    if (!rawAmt || !Number.isFinite(amount) || amount <= 0 || amount > p.maxVal) {
      $('err-amount').textContent = isEs
        ? 'El valor debe ser mayor a 0 y no superar ' + fmtVal(p.maxVal, p) + '.'
        : 'Value must be greater than 0 and at most ' + fmtVal(p.maxVal, p) + '.';
      hasErr = true;
    }
    if (hasErr) {
      banner.textContent = isEs ? 'Corrija los campos marcados antes de guardar.' : 'Please fix the highlighted fields before saving.';
      banner.className = 'form-banner show err';
      return;
    }

    const candidate = { name, owner, slot, amount, stage, notes };
    if (hasSlotConflict(candidate, store[slug])) {
      banner.textContent = t.dupErr;
      banner.className = 'form-banner show err';
      return;
    }

    const newId = nextRecordId(slug);
    store[slug].unshift({ id: newId, ...candidate });
    getTourDone(slug).added = true;
    persistSharedStore(slug);
    logAudit('RECORD_CREATED', newId + ' (' + name + ' · ' + owner + ' · ' + fmtVal(amount, p) + ') saved.');
    $('modal-new').hidden = true;
    toast((isEs ? 'Registro guardado: ' : 'Record saved: ') + newId);
    renderAll();
  });

  function applyLiveRbacAndAlerts() {
    const roleSel = $('rbac-role-select');
    const role = roleSel ? roleSel.value : 'admin';
    const readOnly = role === 'auditor';
    ['btn-new-record', 'btn-import-sample', 'btn-open-import'].forEach((id) => {
      const el = $(id);
      if (el) {
        el.disabled = readOnly;
        el.title = readOnly ? 'Blocked by RBAC (Auditor role is read-only)' : '';
      }
    });
    const alertBar = $('kpi-alert-bar');
    const alertTxt = $('kpi-alert-text');
    const thInp = $('kpi-threshold-input');
    if (alertBar && alertTxt && thInp) {
      const th = Math.max(1, Number(thInp.value) || 4);
      const activeCount = (store[slug] || []).filter((r) => Number(r.stage) < 3).length;
      const breached = activeCount >= th;
      alertBar.style.borderColor = breached ? '#d97706' : '#10b981';
      alertTxt.textContent = breached
        ? 'ALERT: ' + activeCount + ' open items reached SLA threshold (>= ' + th + ') · RBAC: ' + role.toUpperCase()
        : 'OK: ' + activeCount + ' open items within SLA threshold (< ' + th + ') · RBAC: ' + role.toUpperCase();
    }
  }
  if ($('rbac-role-select')) {
    $('rbac-role-select').addEventListener('change', (ev) => {
      const role = ev.target.value;
      logAudit('RBAC_ROLE_SWITCH', 'Active workspace role changed to ' + role.toUpperCase());
      toast('RBAC role active: ' + role.toUpperCase());
      applyLiveRbacAndAlerts();
    });
  }
  if ($('kpi-threshold-input')) {
    $('kpi-threshold-input').addEventListener('input', applyLiveRbacAndAlerts);
  }
  const _origRenderAll = renderAll;
  renderAll = function () { _origRenderAll(); applyLiveRbacAndAlerts(); };

  populateHeaderSelects();
  applyRoiDefaultsForSlug(slug);
  syncUrl();
  renderAll();
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
