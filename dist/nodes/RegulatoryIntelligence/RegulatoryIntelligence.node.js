"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RegulatoryIntelligence = void 0;
const n8n_workflow_1 = require("n8n-workflow");
class RegulatoryIntelligence {
    constructor() {
        this.description = {
            displayName: 'Regulatory Intelligence',
            name: 'regulatoryIntelligence',
            icon: 'file:regulatoryIntelligence.svg',
            group: ['transform'],
            version: 1,
            subtitle: '={{$parameter["taskMode"]}}',
            description: 'Extract compliance requirements, deadlines, and citations from Federal Register, regulations.gov, and state regulations. The compliance radar AI agents trust.',
            defaults: {
                name: 'Regulatory Intelligence',
            },
            inputs: ['main'],
            outputs: ['main'],
            credentials: [
                {
                    name: 'apifyApi',
                    required: true,
                },
            ],
            properties: [
                // Task Mode
                {
                    displayName: 'Task Mode',
                    name: 'taskMode',
                    type: 'options',
                    options: [
                        {
                            name: 'Federal Register',
                            value: 'federal_register',
                            description: 'Track proposed and final rules from the Federal Register',
                        },
                        {
                            name: 'Regulations.gov',
                            value: 'regulations_gov',
                            description: 'Extract dockets, comments, and rulemaking materials',
                        },
                        {
                            name: 'Agency Guidance',
                            value: 'agency_guidance',
                            description: 'Collect guidance documents from specific agencies',
                        },
                        {
                            name: 'Compliance Monitor',
                            value: 'compliance_monitor',
                            description: 'Diff-based change detection on regulations',
                        },
                        {
                            name: 'Deadline Tracker',
                            value: 'deadline_tracker',
                            description: 'Extract all compliance deadlines and dates',
                        },
                        {
                            name: 'Full Intelligence',
                            value: 'full_intelligence',
                            description: 'Comprehensive extraction with all features',
                        },
                    ],
                    default: 'federal_register',
                    description: 'Choose the regulatory intelligence mode',
                },
                // Search Query
                {
                    displayName: 'Search Query',
                    name: 'searchQuery',
                    type: 'string',
                    default: 'artificial intelligence',
                    description: 'Keywords to search for in regulations. Supports boolean operators (AND, OR, NOT).',
                },
                // Agencies
                {
                    displayName: 'Agencies',
                    name: 'agencies',
                    type: 'string',
                    default: '',
                    placeholder: 'FTC, FDA, SEC',
                    description: 'Filter by agencies (comma-separated). Leave empty for all.',
                },
                // Date Range
                {
                    displayName: 'Date Range',
                    name: 'dateRange',
                    type: 'options',
                    options: [
                        { name: 'Last 7 days', value: '7d' },
                        { name: 'Last 30 days', value: '30d' },
                        { name: 'Last 90 days', value: '90d' },
                        { name: 'Last 6 months', value: '180d' },
                        { name: 'Last year', value: '1y' },
                        { name: 'All time', value: 'all' },
                    ],
                    default: '30d',
                    description: 'How far back to search for regulations',
                },
                // Max Results
                {
                    displayName: 'Max Results',
                    name: 'maxResults',
                    type: 'number',
                    default: 10,
                    description: 'Maximum number of regulations to extract',
                },
                // Output Format
                {
                    displayName: 'Output Format',
                    name: 'outputFormat',
                    type: 'options',
                    options: [
                        {
                            name: 'Full - Complete Regulatory Pack',
                            value: 'full',
                            description: 'All extracted data including requirements, deadlines, citations',
                        },
                        {
                            name: 'Compact - Essential Fields Only',
                            value: 'compact',
                            description: 'Summarized output with key fields',
                        },
                        {
                            name: 'RAG Only - Chunks for Vector DB',
                            value: 'rag_only',
                            description: 'Just RAG chunks for vector database ingestion',
                        },
                        {
                            name: 'Checklist Only - Compliance Checklists',
                            value: 'checklist_only',
                            description: 'Just actionable compliance checklists',
                        },
                    ],
                    default: 'full',
                    description: 'Structure of the output data',
                },
                // Additional Options
                {
                    displayName: 'Additional Options',
                    name: 'additionalOptions',
                    type: 'collection',
                    placeholder: 'Add Option',
                    default: {},
                    options: [
                        {
                            displayName: 'Topics',
                            name: 'topics',
                            type: 'multiOptions',
                            options: [
                                { name: 'Artificial Intelligence', value: 'artificial_intelligence' },
                                { name: 'Data Privacy', value: 'data_privacy' },
                                { name: 'Cybersecurity', value: 'cybersecurity' },
                                { name: 'Healthcare', value: 'healthcare' },
                                { name: 'Financial Services', value: 'financial_services' },
                                { name: 'Employment', value: 'employment' },
                                { name: 'Environmental', value: 'environmental' },
                                { name: 'Consumer Protection', value: 'consumer_protection' },
                                { name: 'Government Contracts', value: 'government_contracts' },
                            ],
                            default: [],
                            description: 'Filter by regulatory topic areas',
                        },
                        {
                            displayName: 'Regulation Types',
                            name: 'regulationTypes',
                            type: 'multiOptions',
                            options: [
                                { name: 'Proposed Rule', value: 'proposed_rule' },
                                { name: 'Final Rule', value: 'final_rule' },
                                { name: 'Notice', value: 'notice' },
                                { name: 'Guidance', value: 'guidance' },
                            ],
                            default: ['proposed_rule', 'final_rule'],
                            description: 'Filter by type of regulatory document',
                        },
                        {
                            displayName: 'Extract Requirements',
                            name: 'extractRequirements',
                            type: 'boolean',
                            default: true,
                            description: 'Parse and structure compliance requirements',
                        },
                        {
                            displayName: 'Extract Deadlines',
                            name: 'extractDeadlines',
                            type: 'boolean',
                            default: true,
                            description: 'Extract all dates and deadlines',
                        },
                        {
                            displayName: 'Extract Penalties',
                            name: 'extractPenalties',
                            type: 'boolean',
                            default: true,
                            description: 'Extract penalty information',
                        },
                        {
                            displayName: 'Generate Checklist',
                            name: 'generateChecklist',
                            type: 'boolean',
                            default: true,
                            description: 'Create actionable compliance checklist',
                        },
                        {
                            displayName: 'Include Legal Citations',
                            name: 'includeLegalCitations',
                            type: 'boolean',
                            default: true,
                            description: 'Generate Bluebook-style legal citations',
                        },
                        {
                            displayName: 'Include Agent Summary',
                            name: 'includeAgentSummary',
                            type: 'boolean',
                            default: true,
                            description: 'Generate AI agent-optimized summaries',
                        },
                        {
                            displayName: 'RAG Chunk Size (Tokens)',
                            name: 'ragChunkSize',
                            type: 'number',
                            default: 750,
                            description: 'Target token count for RAG chunks',
                        },
                        {
                            displayName: 'Baseline Run ID',
                            name: 'baselineRunId',
                            type: 'string',
                            default: '',
                            description: 'Previous run ID for change detection (compliance_monitor mode)',
                        },
                    ],
                },
            ],
        };
    }
    async execute() {
        var _a, _b, _c, _d, _e, _f, _g, _h, _j;
        const items = this.getInputData();
        const returnData = [];
        // Get credentials
        const credentials = await this.getCredentials('apifyApi');
        const apiToken = credentials.apiToken;
        // Actor ID for Regulatory Intelligence API
        const actorId = 'cbVGlwy5MXbo59iKS';
        for (let i = 0; i < items.length; i++) {
            try {
                // Get parameters
                const taskMode = this.getNodeParameter('taskMode', i);
                const searchQuery = this.getNodeParameter('searchQuery', i);
                const agenciesStr = this.getNodeParameter('agencies', i);
                const dateRange = this.getNodeParameter('dateRange', i);
                const maxResults = this.getNodeParameter('maxResults', i);
                const outputFormat = this.getNodeParameter('outputFormat', i);
                const additionalOptions = this.getNodeParameter('additionalOptions', i);
                // Parse agencies
                const agencies = agenciesStr
                    ? agenciesStr.split(',').map((a) => a.trim()).filter(Boolean)
                    : [];
                // Build actor input
                const actorInput = {
                    taskMode,
                    searchQuery,
                    agencies,
                    dateRange,
                    maxResults,
                    outputFormat,
                    ...additionalOptions,
                };
                // Start actor run
                const runResponse = await this.helpers.request({
                    method: 'POST',
                    url: `https://api.apify.com/v2/acts/${actorId}/runs`,
                    qs: { token: apiToken, waitForFinish: 120 },
                    headers: { 'Content-Type': 'application/json' },
                    body: actorInput,
                    json: true,
                });
                const runId = (_a = runResponse.data) === null || _a === void 0 ? void 0 : _a.id;
                const runStatus = (_b = runResponse.data) === null || _b === void 0 ? void 0 : _b.status;
                if (runStatus !== 'SUCCEEDED') {
                    throw new n8n_workflow_1.NodeOperationError(this.getNode(), `Actor run failed with status: ${runStatus}`, { itemIndex: i });
                }
                // Get dataset items
                const datasetId = (_c = runResponse.data) === null || _c === void 0 ? void 0 : _c.defaultDatasetId;
                const datasetResponse = await this.helpers.request({
                    method: 'GET',
                    url: `https://api.apify.com/v2/datasets/${datasetId}/items`,
                    qs: { token: apiToken },
                    json: true,
                });
                const results = datasetResponse;
                // Process each result based on output format
                for (const result of results) {
                    let outputData;
                    switch (outputFormat) {
                        case 'compact':
                            outputData = {
                                regulation: result.regulation,
                                requirements: (_d = result.requirements) === null || _d === void 0 ? void 0 : _d.slice(0, 5),
                                deadlines: result.deadlines,
                                agentSummary: result.agentSummary,
                                citations: result.citations,
                                quality: result.quality,
                            };
                            break;
                        case 'rag_only':
                            outputData = {
                                regulationId: (_e = result.regulation) === null || _e === void 0 ? void 0 : _e.id,
                                title: (_f = result.regulation) === null || _f === void 0 ? void 0 : _f.title,
                                chunks: result.chunks,
                                langchainMetadata: result.langchainMetadata,
                            };
                            break;
                        case 'checklist_only':
                            outputData = {
                                regulation: {
                                    id: (_g = result.regulation) === null || _g === void 0 ? void 0 : _g.id,
                                    title: (_h = result.regulation) === null || _h === void 0 ? void 0 : _h.title,
                                    agency: (_j = result.regulation) === null || _j === void 0 ? void 0 : _j.agency,
                                },
                                complianceChecklist: result.complianceChecklist,
                                deadlines: result.deadlines,
                                citations: result.citations,
                            };
                            break;
                        default:
                            outputData = result;
                    }
                    returnData.push({ json: outputData });
                }
                // If no results, return empty with metadata
                if (results.length === 0) {
                    returnData.push({
                        json: {
                            message: 'No regulations found matching criteria',
                            searchQuery,
                            taskMode,
                            agencies,
                            dateRange,
                        },
                    });
                }
            }
            catch (error) {
                if (this.continueOnFail()) {
                    returnData.push({
                        json: {
                            error: error.message,
                        },
                    });
                    continue;
                }
                throw error;
            }
        }
        return [returnData];
    }
}
exports.RegulatoryIntelligence = RegulatoryIntelligence;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiUmVndWxhdG9yeUludGVsbGlnZW5jZS5ub2RlLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vbm9kZXMvUmVndWxhdG9yeUludGVsbGlnZW5jZS9SZWd1bGF0b3J5SW50ZWxsaWdlbmNlLm5vZGUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6Ijs7O0FBQUEsK0NBT3NCO0FBRXRCLE1BQWEsc0JBQXNCO0lBQW5DO1FBQ0UsZ0JBQVcsR0FBeUI7WUFDbEMsV0FBVyxFQUFFLHlCQUF5QjtZQUN0QyxJQUFJLEVBQUUsd0JBQXdCO1lBQzlCLElBQUksRUFBRSxpQ0FBaUM7WUFDdkMsS0FBSyxFQUFFLENBQUMsV0FBVyxDQUFDO1lBQ3BCLE9BQU8sRUFBRSxDQUFDO1lBQ1YsUUFBUSxFQUFFLDZCQUE2QjtZQUN2QyxXQUFXLEVBQUUsZ0tBQWdLO1lBQzdLLFFBQVEsRUFBRTtnQkFDUixJQUFJLEVBQUUseUJBQXlCO2FBQ2hDO1lBQ0QsTUFBTSxFQUFFLENBQUMsTUFBTSxDQUFDO1lBQ2hCLE9BQU8sRUFBRSxDQUFDLE1BQU0sQ0FBQztZQUNqQixXQUFXLEVBQUU7Z0JBQ1g7b0JBQ0UsSUFBSSxFQUFFLFVBQVU7b0JBQ2hCLFFBQVEsRUFBRSxJQUFJO2lCQUNmO2FBQ0Y7WUFDRCxVQUFVLEVBQUU7Z0JBQ1YsWUFBWTtnQkFDWjtvQkFDRSxXQUFXLEVBQUUsV0FBVztvQkFDeEIsSUFBSSxFQUFFLFVBQVU7b0JBQ2hCLElBQUksRUFBRSxTQUFTO29CQUNmLE9BQU8sRUFBRTt3QkFDUDs0QkFDRSxJQUFJLEVBQUUsa0JBQWtCOzRCQUN4QixLQUFLLEVBQUUsa0JBQWtCOzRCQUN6QixXQUFXLEVBQUUsMERBQTBEO3lCQUN4RTt3QkFDRDs0QkFDRSxJQUFJLEVBQUUsaUJBQWlCOzRCQUN2QixLQUFLLEVBQUUsaUJBQWlCOzRCQUN4QixXQUFXLEVBQUUscURBQXFEO3lCQUNuRTt3QkFDRDs0QkFDRSxJQUFJLEVBQUUsaUJBQWlCOzRCQUN2QixLQUFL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UUFBUTs0QkFDUixRQUFROzRCQUNSLFNBQVM7eUJBQ1Y7cUJBQ0YsQ0FBQyxDQUFDO2dCQUNMLENBQUM7WUFDSCxDQUFDO1lBQUMsT0FBTyxLQUFLLEVBQUUsQ0FBQztnQkFDZixJQUFJLElBQUksQ0FBQyxjQUFjLEVBQUUsRUFBRSxDQUFDO29CQUMxQixVQUFVLENBQUMsSUFBSSxDQUFDO3dCQUNkLElBQUksRUFBRTs0QkFDSixLQUFLLEVBQUcsS0FBZSxDQUFDLE9BQU87eUJBQ2hDO3FCQUNGLENBQUMsQ0FBQztvQkFDSCxTQUFTO2dCQUNYLENBQUM7Z0JBQ0QsTUFBTSxLQUFLLENBQUM7WUFDZCxDQUFDO1FBQ0gsQ0FBQztRQUVELE9BQU8sQ0FBQyxVQUFVLENBQUMsQ0FBQztJQUN0QixDQUFDO0NBQ0Y7QUE1WEQsd0RBNFhDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHtcbiAgSURhdGFPYmplY3QsXG4gIElFeGVjdXRlRnVuY3Rpb25zLFxuICBJTm9kZUV4ZWN1dGlvbkRhdGEsXG4gIElOb2RlVHlwZSxcbiAgSU5vZGVUeXBlRGVzY3JpcHRpb24sXG4gIE5vZGVPcGVyYXRpb25FcnJvcixcbn0gZnJvbSAnbjhuLXdvcmtmbG93JztcblxuZXhwb3J0IGNsYXNzIFJlZ3VsYXRvcnlJbnRlbGxpZ2VuY2UgaW1wbGVtZW50cyBJTm9kZVR5cGUge1xuICBkZXNjcmlwdGlvbjogSU5vZGVUeXBlRGVzY3JpcHRpb24gPSB7XG4gICAgZGlzcGxheU5hbWU6ICdSZWd1bGF0b3J5IEludGVsbGlnZW5jZScsXG4gICAgbmFtZTogJ3JlZ3VsYXRvcnlJbnRlbGxpZ2VuY2UnLFxuICAgIGljb246ICdmaWxlOnJlZ3VsYXRvcnlJbnRlbGxpZ2VuY2Uuc3ZnJyxcbiAgICBncm91cDogWyd0cmFuc2Zvcm0nXSxcbiAgICB2ZXJzaW9uOiAxLFxuICAgIHN1YnRpdGxlOiAnPXt7JHBhcmFtZXRlcltcInRhc2tNb2RlXCJdfX0nLFxuICAgIGRlc2NyaXB0aW9uOiAnRXh0cmFjdCBjb21wbGlhbmNlIHJlcXVpcmVtZW50cywgZGVhZGxpbmVzLCBhbmQgY2l0YXRpb25zIGZyb20gRmVkZXJhbCBSZWdpc3RlciwgcmVndWxhdGlvbnMuZ292LCBhbmQgc3RhdGUgcmVndWxhdGlvbnMuIFRoZSBjb21wbGlhbmNlIHJhZGFyIEFJIGFnZW50cyB0cnVzdC4nLFxuICAgIGRlZmF1bHRzOiB7XG4gICAgICBuYW1lOiAnUmVndWxhdG9yeSBJbnRlbGxpZ2VuY2UnLFxuICAgIH0sXG4gICAgaW5wdXRzOiBbJ21haW4nXSxcbiAgICBvdXRwdXRzOiBbJ21haW4nXSxcbiAgICBjcmVkZW50aWFsczogW1xuICAgICAge1xuICAgICAgICBuYW1lOiAnYXBpZnlBcGknLFxuICAgICAgICByZXF1aXJlZDogdHJ1ZSxcbiAgICAgIH0sXG4gICAgXSxcbiAgICBwcm9wZXJ0aWVzOiBbXG4gICAgICAvLyBUYXNrIE1vZGVcbiAgICAgIHtcbiAgICAgICAgZGlzcGxheU5hbWU6ICdUYXNrIE1vZGUnLFxuICAgICAgICBuYW1lOiAndGFza01vZGUnLFxuICAgICAgICB0eXBlOiAnb3B0aW9ucycsXG4gICAgICAgIG9wdGlvbnM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBuYW1lOiAnRmVkZXJhbCBSZWdpc3RlcicsXG4gICAgICAgICAgICB2YWx1ZTogJ2ZlZGVyYWxfcmVnaXN0ZXInLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdUcmFjayBwcm9wb3NlZCBhbmQgZmluYWwgcnVsZXMgZnJvbSB0aGUgRmVkZXJhbCBSZWdpc3RlcicsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBuYW1lOiAnUmVndWxhdGlvbnMuZ292JyxcbiAgICAgICAgICAgIHZhbHVlOiAncmVndWxhdGlvbnNfZ292JyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnRXh0cmFjdCBkb2NrZXRzLCBjb21tZW50cywgYW5kIHJ1bGVtYWtpbmcgbWF0ZXJpYWxzJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIG5hbWU6ICdBZ2VuY3kgR3VpZGFuY2UnLFxuICAgICAgICAgICAgdmFsdWU6ICdhZ2VuY3lfZ3VpZGFuY2UnLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdDb2xsZWN0IGd1aWRhbmNlIGRvY3VtZW50cyBmcm9tIHNwZWNpZmljIGFnZW5jaWVzJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIG5hbWU6ICdDb21wbGlhbmNlIE1vbml0b3InLFxuICAgICAgICAgICAgdmFsdWU6ICdjb21wbGlhbmNlX21vbml0b3InLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdEaWZmLWJhc2VkIGNoYW5nZSBkZXRlY3Rpb24gb24gcmVndWxhdGlvbnMnLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgbmFtZTogJ0RlYWRsaW5lIFRyYWNrZXInLFxuICAgICAgICAgICAgdmFsdWU6ICdkZWFkbGluZV90cmFja2VyJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnRXh0cmFjdCBhbGwgY29tcGxpYW5jZSBkZWFkbGluZXMgYW5kIGRhdGVzJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIG5hbWU6ICdGdWxsIEludGVsbGlnZW5jZScsXG4gICAgICAgICAgICB2YWx1ZTogJ2Z1bGxfaW50ZWxsaWdlbmNlJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnQ29tcHJlaGVuc2l2ZSBleHRyYWN0aW9uIHdpdGggYWxsIGZlYXR1cmVzJyxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgICBkZWZhdWx0OiAnZmVkZXJhbF9yZWdpc3RlcicsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnQ2hvb3NlIHRoZSByZWd1bGF0b3J5IGludGVsbGlnZW5jZSBtb2RlJyxcbiAgICAgIH0sXG5cbiAgICAgIC8vIFNlYXJjaCBRdWVyeVxuICAgICAge1xuICAgICAgICBkaXNwbGF5TmFtZTogJ1NlYXJjaCBRdWVyeScsXG4gICAgICAgIG5hbWU6ICdzZWFyY2hRdWVyeScsXG4gICAgICAgIHR5cGU6ICdzdHJpbmcnLFxuICAgICAgICBkZWZhdWx0OiAnYXJ0aWZpY2lhbCBpbnRlbGxpZ2VuY2UnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0tleXdvcmRzIHRvIHNlYXJjaCBmb3IgaW4gcmVndWxhdGlvbnMuIFN1cHBvcnRzIGJvb2xlYW4gb3BlcmF0b3JzIChBTkQsIE9SLCBOT1QpLicsXG4gICAgICB9LFxuXG4gICAgICAvLyBBZ2VuY2llc1xuICAgICAge1xuICAgICAgICBkaXNwbGF5TmFtZTogJ0FnZW5jaWVzJyxcbiAgICAgICAgbmFtZTogJ2FnZW5jaWVzJyxcbiAgICAgICAgdHlwZTogJ3N0cmluZycsXG4gICAgICAgIGRlZmF1bHQ6ICcnLFxuICAgICAgICBwbGFjZWhvbGRlcjogJ0ZUQywgRkRBLCBTRUMnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0ZpbHRlciBieSBhZ2VuY2llcyAoY29tbWEtc2VwYXJhdGVkKS4gTGVhdmUgZW1wdHkgZm9yIGFsbC4nLFxuICAgICAgfSxcblxuICAgICAgLy8gRGF0ZSBSYW5nZVxuICAgICAge1xuICAgICAgICBkaXNwbGF5TmFtZTogJ0RhdGUgUmFuZ2UnLFxuICAgICAgICBuYW1lOiAnZGF0ZVJhbmdlJyxcbiAgICAgICAgdHlwZTogJ29wdGlvbnMnLFxuICAgICAgICBvcHRpb25zOiBbXG4gICAgICAgICAgeyBuYW1lOiAnTGFzdCA3IGRheXMnLCB2YWx1ZTogJzdkJyB9LFxuICAgICAgICAgIHsgbmFtZTogJ0xhc3QgMzAgZGF5cycsIHZhbHVlOiAnMzBkJyB9LFxuICAgICAgICAgIHsgbmFtZTogJ0xhc3QgOTAgZGF5cycsIHZhbHVlOiAnOTBkJyB9LFxuICAgICAgICAgIHsgbmFtZTogJ0xhc3QgNiBtb250aHMnLCB2YWx1ZTogJzE4MGQnIH0sXG4gICAgICAgICAgeyBuYW1lOiAnTGFzdCB5ZWFyJywgdmFsdWU6ICcxeScgfSxcbiAgICAgICAgICB7IG5hbWU6ICdBbGwgdGltZScsIHZhbHVlOiAnYWxsJyB9LFxuICAgICAgICBdLFxuICAgICAgICBkZWZhdWx0OiAnMzBkJyxcbiAgICAgICAgZGVzY3JpcHRpb246ICdIb3cgZmFyIGJhY2sgdG8gc2VhcmNoIGZvciByZWd1bGF0aW9ucycsXG4gICAgICB9LFxuXG4gICAgICAvLyBNYXggUmVzdWx0c1xuICAgICAge1xuICAgICAgICBkaXNwbGF5TmFtZTogJ01heCBSZXN1bHRzJyxcbiAgICAgICAgbmFtZTogJ21heFJlc3VsdHMnLFxuICAgICAgICB0eXBlOiAnbnVtYmVyJyxcbiAgICAgICAgZGVmYXVsdDogMTAsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnTWF4aW11bSBudW1iZXIgb2YgcmVndWxhdGlvbnMgdG8gZXh0cmFjdCcsXG4gICAgICB9LFxuXG4gICAgICAvLyBPdXRwdXQgRm9ybWF0XG4gICAgICB7XG4gICAgICAgIGRpc3BsYXlOYW1lOiAnT3V0cHV0IEZvcm1hdCcsXG4gICAgICAgIG5hbWU6ICdvdXRwdXRGb3JtYXQnLFxuICAgICAgICB0eXBlOiAnb3B0aW9ucycsXG4gICAgICAgIG9wdGlvbnM6IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICBuYW1lOiAnRnVsbCAtIENvbXBsZXRlIFJlZ3VsYXRvcnkgUGFjaycsXG4gICAgICAgICAgICB2YWx1ZTogJ2Z1bGwnLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdBbGwgZXh0cmFjdGVkIGRhdGEgaW5jbHVkaW5nIHJlcXVpcmVtZW50cywgZGVhZGxpbmVzLCBjaXRhdGlvbnMnLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgbmFtZTogJ0NvbXBhY3QgLSBFc3NlbnRpYWwgRmllbGRzIE9ubHknLFxuICAgICAgICAgICAgdmFsdWU6ICdjb21wYWN0JyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnU3VtbWFyaXplZCBvdXRwdXQgd2l0aCBrZXkgZmllbGRzJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIG5hbWU6ICdSQUcgT25seSAtIENodW5rcyBmb3IgVmVjdG9yIERCJyxcbiAgICAgICAgICAgIHZhbHVlOiAncmFnX29ubHknLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdKdXN0IFJBRyBjaHVua3MgZm9yIHZlY3RvciBkYXRhYmFzZSBpbmdlc3Rpb24nLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgbmFtZTogJ0NoZWNrbGlzdCBPbmx5IC0gQ29tcGxpYW5jZSBDaGVja2xpc3RzJyxcbiAgICAgICAgICAgIHZhbHVlOiAnY2hlY2tsaXN0X29ubHknLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdKdXN0IGFjdGlvbmFibGUgY29tcGxpYW5jZSBjaGVja2xpc3RzJyxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgICBkZWZhdWx0OiAnZnVsbCcsXG4gICAgICAgIGRlc2NyaXB0aW9uOiAnU3RydWN0dXJlIG9mIHRoZSBvdXRwdXQgZGF0YScsXG4gICAgICB9LFxuXG4gICAgICAvLyBBZGRpdGlvbmFsIE9wdGlvbnNcbiAgICAgIHtcbiAgICAgICAgZGlzcGxheU5hbWU6ICdBZGRpdGlvbmFsIE9wdGlvbnMnLFxuICAgICAgICBuYW1lOiAnYWRkaXRpb25hbE9wdGlvbnMnLFxuICAgICAgICB0eXBlOiAnY29sbGVjdGlvbicsXG4gICAgICAgIHBsYWNlaG9sZGVyOiAnQWRkIE9wdGlvbicsXG4gICAgICAgIGRlZmF1bHQ6IHt9LFxuICAgICAgICBvcHRpb25zOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgZGlzcGxheU5hbWU6ICdUb3BpY3MnLFxuICAgICAgICAgICAgbmFtZTogJ3RvcGljcycsXG4gICAgICAgICAgICB0eXBlOiAnbXVsdGlPcHRpb25zJyxcbiAgICAgICAgICAgIG9wdGlvbnM6IFtcbiAgICAgICAgICAgICAgeyBuYW1lOiAnQXJ0aWZpY2lhbCBJbnRlbGxpZ2VuY2UnLCB2YWx1ZTogJ2FydGlmaWNpYWxfaW50ZWxsaWdlbmNlJyB9LFxuICAgICAgICAgICAgICB7IG5hbWU6ICdEYXRhIFByaXZhY3knLCB2YWx1ZTogJ2RhdGFfcHJpdmFjeScgfSxcbiAgICAgICAgICAgICAgeyBuYW1lOiAnQ3liZXJzZWN1cml0eScsIHZhbHVlOiAnY3liZXJzZWN1cml0eScgfSxcbiAgICAgICAgICAgICAgeyBuYW1lOiAnSGVhbHRoY2FyZScsIHZhbHVlOiAnaGVhbHRoY2FyZScgfSxcbiAgICAgICAgICAgICAgeyBuYW1lOiAnRmluYW5jaWFsIFNlcnZpY2VzJywgdmFsdWU6ICdmaW5hbmNpYWxfc2VydmljZXMnIH0sXG4gICAgICAgICAgICAgIHsgbmFtZTogJ0VtcGxveW1lbnQnLCB2YWx1ZTogJ2VtcGxveW1lbnQnIH0sXG4gICAgICAgICAgICAgIHsgbmFtZTogJ0Vudmlyb25tZW50YWwnLCB2YWx1ZTogJ2Vudmlyb25tZW50YWwnIH0sXG4gICAgICAgICAgICAgIHsgbmFtZTogJ0NvbnN1bWVyIFByb3RlY3Rpb24nLCB2YWx1ZTogJ2NvbnN1bWVyX3Byb3RlY3Rpb24nIH0sXG4gICAgICAgICAgICAgIHsgbmFtZTogJ0dvdmVybm1lbnQgQ29udHJhY3RzJywgdmFsdWU6ICdnb3Zlcm5tZW50X2NvbnRyYWN0cycgfSxcbiAgICAgICAgICAgIF0sXG4gICAgICAgICAgICBkZWZhdWx0OiBbXSxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnRmlsdGVyIGJ5IHJlZ3VsYXRvcnkgdG9waWMgYXJlYXMnLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgZGlzcGxheU5hbWU6ICdSZWd1bGF0aW9uIFR5cGVzJyxcbiAgICAgICAgICAgIG5hbWU6ICdyZWd1bGF0aW9uVHlwZXMnLFxuICAgICAgICAgICAgdHlwZTogJ211bHRpT3B0aW9ucycsXG4gICAgICAgICAgICBvcHRpb25zOiBbXG4gICAgICAgICAgICAgIHsgbmFtZTogJ1Byb3Bvc2VkIFJ1bGUnLCB2YWx1ZTogJ3Byb3Bvc2VkX3J1bGUnIH0sXG4gICAgICAgICAgICAgIHsgbmFtZTogJ0ZpbmFsIFJ1bGUnLCB2YWx1ZTogJ2ZpbmFsX3J1bGUnIH0sXG4gICAgICAgICAgICAgIHsgbmFtZTogJ05vdGljZScsIHZhbHVlOiAnbm90aWNlJyB9LFxuICAgICAgICAgICAgICB7IG5hbWU6ICdHdWlkYW5jZScsIHZhbHVlOiAnZ3VpZGFuY2UnIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgICAgZGVmYXVsdDogWydwcm9wb3NlZF9ydWxlJywgJ2ZpbmFsX3J1bGUnXSxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnRmlsdGVyIGJ5IHR5cGUgb2YgcmVndWxhdG9yeSBkb2N1bWVudCcsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBkaXNwbGF5TmFtZTogJ0V4dHJhY3QgUmVxdWlyZW1lbnRzJyxcbiAgICAgICAgICAgIG5hbWU6ICdleHRyYWN0UmVxdWlyZW1lbnRzJyxcbiAgICAgICAgICAgIHR5cGU6ICdib29sZWFuJyxcbiAgICAgICAgICAgIGRlZmF1bHQ6IHRydWUsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ1BhcnNlIGFuZCBzdHJ1Y3R1cmUgY29tcGxpYW5jZSByZXF1aXJlbWVudHMnLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgZGlzcGxheU5hbWU6ICdFeHRyYWN0IERlYWRsaW5lcycsXG4gICAgICAgICAgICBuYW1lOiAnZXh0cmFjdERlYWRsaW5lcycsXG4gICAgICAgICAgICB0eXBlOiAnYm9vbGVhbicsXG4gICAgICAgICAgICBkZWZhdWx0OiB0cnVlLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdFeHRyYWN0IGFsbCBkYXRlcyBhbmQgZGVhZGxpbmVzJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGRpc3BsYXlOYW1lOiAnRXh0cmFjdCBQZW5hbHRpZXMnLFxuICAgICAgICAgICAgbmFtZTogJ2V4dHJhY3RQZW5hbHRpZXMnLFxuICAgICAgICAgICAgdHlwZTogJ2Jvb2xlYW4nLFxuICAgICAgICAgICAgZGVmYXVsdDogdHJ1ZSxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnRXh0cmFjdCBwZW5hbHR5IGluZm9ybWF0aW9uJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGRpc3BsYXlOYW1lOiAnR2VuZXJhdGUgQ2hlY2tsaXN0JyxcbiAgICAgICAgICAgIG5hbWU6ICdnZW5lcmF0ZUNoZWNrbGlzdCcsXG4gICAgICAgICAgICB0eXBlOiAnYm9vbGVhbicsXG4gICAgICAgICAgICBkZWZhdWx0OiB0cnVlLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdDcmVhdGUgYWN0aW9uYWJsZSBjb21wbGlhbmNlIGNoZWNrbGlzdCcsXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICBkaXNwbGF5TmFtZTogJ0luY2x1ZGUgTGVnYWwgQ2l0YXRpb25zJyxcbiAgICAgICAgICAgIG5hbWU6ICdpbmNsdWRlTGVnYWxDaXRhdGlvbnMnLFxuICAgICAgICAgICAgdHlwZTogJ2Jvb2xlYW4nLFxuICAgICAgICAgICAgZGVmYXVsdDogdHJ1ZSxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnR2VuZXJhdGUgQmx1ZWJvb2stc3R5bGUgbGVnYWwgY2l0YXRpb25zJyxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIGRpc3BsYXlOYW1lOiAnSW5jbHVkZSBBZ2VudCBTdW1tYXJ5JyxcbiAgICAgICAgICAgIG5hbWU6ICdpbmNsdWRlQWdlbnRTdW1tYXJ5JyxcbiAgICAgICAgICAgIHR5cGU6ICdib29sZWFuJyxcbiAgICAgICAgICAgIGRlZmF1bHQ6IHRydWUsXG4gICAgICAgICAgICBkZXNjcmlwdGlvbjogJ0dlbmVyYXRlIEFJIGFnZW50LW9wdGltaXplZCBzdW1tYXJpZXMnLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgZGlzcGxheU5hbWU6ICdSQUcgQ2h1bmsgU2l6ZSAoVG9rZW5zKScsXG4gICAgICAgICAgICBuYW1lOiAncmFnQ2h1bmtTaXplJyxcbiAgICAgICAgICAgIHR5cGU6ICdudW1iZXInLFxuICAgICAgICAgICAgZGVmYXVsdDogNzUwLFxuICAgICAgICAgICAgZGVzY3JpcHRpb246ICdUYXJnZXQgdG9rZW4gY291bnQgZm9yIFJBRyBjaHVua3MnLFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgZGlzcGxheU5hbWU6ICdCYXNlbGluZSBSdW4gSUQnLFxuICAgICAgICAgICAgbmFtZTogJ2Jhc2VsaW5lUnVuSWQnLFxuICAgICAgICAgICAgdHlwZTogJ3N0cmluZycsXG4gICAgICAgICAgICBkZWZhdWx0OiAnJyxcbiAgICAgICAgICAgIGRlc2NyaXB0aW9uOiAnUHJldmlvdXMgcnVuIElEIGZvciBjaGFuZ2UgZGV0ZWN0aW9uIChjb21wbGlhbmNlX21vbml0b3IgbW9kZSknLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9LFxuICAgIF0sXG4gIH07XG5cbiAgYXN5bmMgZXhlY3V0ZSh0aGlzOiBJRXhlY3V0ZUZ1bmN0aW9ucyk6IFByb21pc2U8SU5vZGVFeGVjdXRpb25EYXRhW11bXT4ge1xuICAgIGNvbnN0IGl0ZW1zID0gdGhpcy5nZXRJbnB1dERhdGEoKTtcbiAgICBjb25zdCByZXR1cm5EYXRhOiBJTm9kZUV4ZWN1dGlvbkRhdGFbXSA9IFtdO1xuXG4gICAgLy8gR2V0IGNyZWRlbnRpYWxzXG4gICAgY29uc3QgY3JlZGVudGlhbHMgPSBhd2FpdCB0aGlzLmdldENyZWRlbnRpYWxzKCdhcGlmeUFwaScpO1xuICAgIGNvbnN0IGFwaVRva2VuID0gY3JlZGVudGlhbHMuYXBpVG9rZW4gYXMgc3RyaW5nO1xuXG4gICAgLy8gQWN0b3IgSUQgZm9yIFJlZ3VsYXRvcnkgSW50ZWxsaWdlbmNlIEFQSVxuICAgIGNvbnN0IGFjdG9ySWQgPSAnY2JWR2x3eTVNWGJvNTlpS1MnO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBpdGVtcy5sZW5ndGg7IGkrKykge1xuICAgICAgdHJ5IHtcbiAgICAgICAgLy8gR2V0IHBhcmFtZXRlcnNcbiAgICAgICAgY29uc3QgdGFza01vZGUgPSB0aGlzLmdldE5vZGVQYXJhbWV0ZXIoJ3Rhc2tNb2RlJywgaSkgYXMgc3RyaW5nO1xuICAgICAgICBjb25zdCBzZWFyY2hRdWVyeSA9IHRoaXMuZ2V0Tm9kZVBhcmFtZXRlcignc2VhcmNoUXVlcnknLCBpKSBhcyBzdHJpbmc7XG4gICAgICAgIGNvbnN0IGFnZW5jaWVzU3RyID0gdGhpcy5nZXROb2RlUGFyYW1ldGVyKCdhZ2VuY2llcycsIGkpIGFzIHN0cmluZztcbiAgICAgICAgY29uc3QgZGF0ZVJhbmdlID0gdGhpcy5nZXROb2RlUGFyYW1ldGVyKCdkYXRlUmFuZ2UnLCBpKSBhcyBzdHJpbmc7XG4gICAgICAgIGNvbnN0IG1heFJlc3VsdHMgPSB0aGlzLmdldE5vZGVQYXJhbWV0ZXIoJ21heFJlc3VsdHMnLCBpKSBhcyBudW1iZXI7XG4gICAgICAgIGNvbnN0IG91dHB1dEZvcm1hdCA9IHRoaXMuZ2V0Tm9kZVBhcmFtZXRlcignb3V0cHV0Rm9ybWF0JywgaSkgYXMgc3RyaW5nO1xuICAgICAgICBjb25zdCBhZGRpdGlvbmFsT3B0aW9ucyA9IHRoaXMuZ2V0Tm9kZVBhcmFtZXRlcignYWRkaXRpb25hbE9wdGlvbnMnLCBpKSBhcyBJRGF0YU9iamVjdDtcblxuICAgICAgICAvLyBQYXJzZSBhZ2VuY2llc1xuICAgICAgICBjb25zdCBhZ2VuY2llcyA9IGFnZW5jaWVzU3RyXG4gICAgICAgICAgPyBhZ2VuY2llc1N0ci5zcGxpdCgnLCcpLm1hcCgoYSkgPT4gYS50cmltKCkpLmZpbHRlcihCb29sZWFuKVxuICAgICAgICAgIDogW107XG5cbiAgICAgICAgLy8gQnVpbGQgYWN0b3IgaW5wdXRcbiAgICAgICAgY29uc3QgYWN0b3JJbnB1dDogSURhdGFPYmplY3QgPSB7XG4gICAgICAgICAgdGFza01vZGUsXG4gICAgICAgICAgc2VhcmNoUXVlcnksXG4gICAgICAgICAgYWdlbmNpZXMsXG4gICAgICAgICAgZGF0ZVJhbmdlLFxuICAgICAgICAgIG1heFJlc3VsdHMsXG4gICAgICAgICAgb3V0cHV0Rm9ybWF0LFxuICAgICAgICAgIC4uLmFkZGl0aW9uYWxPcHRpb25zLFxuICAgICAgICB9O1xuXG4gICAgICAgIC8vIFN0YXJ0IGFjdG9yIHJ1blxuICAgICAgICBjb25zdCBydW5SZXNwb25zZSA9IGF3YWl0IHRoaXMuaGVscGVycy5yZXF1ZXN0KHtcbiAgICAgICAgICBtZXRob2Q6ICdQT1NUJyxcbiAgICAgICAgICB1cmw6IGBodHRwczovL2FwaS5hcGlmeS5jb20vdjIvYWN0cy8ke2FjdG9ySWR9L3J1bnNgLFxuICAgICAgICAgIHFzOiB7IHRva2VuOiBhcGlUb2tlbiwgd2FpdEZvckZpbmlzaDogMTIwIH0sXG4gICAgICAgICAgaGVhZGVyczogeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0sXG4gICAgICAgICAgYm9keTogYWN0b3JJbnB1dCxcbiAgICAgICAgICBqc29uOiB0cnVlLFxuICAgICAgICB9KTtcblxuICAgICAgICBjb25zdCBydW5JZCA9IHJ1blJlc3BvbnNlLmRhdGE/LmlkO1xuICAgICAgICBjb25zdCBydW5TdGF0dXMgPSBydW5SZXNwb25zZS5kYXRhPy5zdGF0dXM7XG5cbiAgICAgICAgaWYgKHJ1blN0YXR1cyAhPT0gJ1NVQ0NFRURFRCcpIHtcbiAgICAgICAgICB0aHJvdyBuZXcgTm9kZU9wZXJhdGlvbkVycm9yKFxuICAgICAgICAgICAgdGhpcy5nZXROb2RlKCksXG4gICAgICAgICAgICBgQWN0b3IgcnVuIGZhaWxlZCB3aXRoIHN0YXR1czogJHtydW5TdGF0dXN9YCxcbiAgICAgICAgICAgIHsgaXRlbUluZGV4OiBpIH1cbiAgICAgICAgICApO1xuICAgICAgICB9XG5cbiAgICAgICAgLy8gR2V0IGRhdGFzZXQgaXRlbXNcbiAgICAgICAgY29uc3QgZGF0YXNldElkID0gcnVuUmVzcG9uc2UuZGF0YT8uZGVmYXVsdERhdGFzZXRJZDtcbiAgICAgICAgY29uc3QgZGF0YXNldFJlc3BvbnNlID0gYXdhaXQgdGhpcy5oZWxwZXJzLnJlcXVlc3Qoe1xuICAgICAgICAgIG1ldGhvZDogJ0dFVCcsXG4gICAgICAgICAgdXJsOiBgaHR0cHM6Ly9hcGkuYXBpZnkuY29tL3YyL2RhdGFzZXRzLyR7ZGF0YXNldElkfS9pdGVtc2AsXG4gICAgICAgICAgcXM6IHsgdG9rZW46IGFwaVRva2VuIH0sXG4gICAgICAgICAganNvbjogdHJ1ZSxcbiAgICAgICAgfSk7XG5cbiAgICAgICAgY29uc3QgcmVzdWx0cyA9IGRhdGFzZXRSZXNwb25zZSBhcyBJRGF0YU9iamVjdFtdO1xuXG4gICAgICAgIC8vIFByb2Nlc3MgZWFjaCByZXN1bHQgYmFzZWQgb24gb3V0cHV0IGZvcm1hdFxuICAgICAgICBmb3IgKGNvbnN0IHJlc3VsdCBvZiByZXN1bHRzKSB7XG4gICAgICAgICAgbGV0IG91dHB1dERhdGE6IElEYXRhT2JqZWN0O1xuXG4gICAgICAgICAgc3dpdGNoIChvdXRwdXRGb3JtYXQpIHtcbiAgICAgICAgICAgIGNhc2UgJ2NvbXBhY3QnOlxuICAgICAgICAgICAgICBvdXRwdXREYXRhID0ge1xuICAgICAgICAgICAgICAgIHJlZ3VsYXRpb246IHJlc3VsdC5yZWd1bGF0aW9uLFxuICAgICAgICAgICAgICAgIHJlcXVpcmVtZW50czogKHJlc3VsdC5yZXF1aXJlbWVudHMgYXMgSURhdGFPYmplY3RbXSk/LnNsaWNlKDAsIDUpLFxuICAgICAgICAgICAgICAgIGRlYWRsaW5lczogcmVzdWx0LmRlYWRsaW5lcyxcbiAgICAgICAgICAgICAgICBhZ2VudFN1bW1hcnk6IHJlc3VsdC5hZ2VudFN1bW1hcnksXG4gICAgICAgICAgICAgICAgY2l0YXRpb25zOiByZXN1bHQuY2l0YXRpb25zLFxuICAgICAgICAgICAgICAgIHF1YWxpdHk6IHJlc3VsdC5xdWFsaXR5LFxuICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgY2FzZSAncmFnX29ubHknOlxuICAgICAgICAgICAgICBvdXRwdXREYXRhID0ge1xuICAgICAgICAgICAgICAgIHJlZ3VsYXRpb25JZDogKHJlc3VsdC5yZWd1bGF0aW9uIGFzIElEYXRhT2JqZWN0KT8uaWQsXG4gICAgICAgICAgICAgICAgdGl0bGU6IChyZXN1bHQucmVndWxhdGlvbiBhcyBJRGF0YU9iamVjdCk/LnRpdGxlLFxuICAgICAgICAgICAgICAgIGNodW5rczogcmVzdWx0LmNodW5rcyxcbiAgICAgICAgICAgICAgICBsYW5nY2hhaW5NZXRhZGF0YTogcmVzdWx0LmxhbmdjaGFpbk1ldGFkYXRhLFxuICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgICBicmVhaztcblxuICAgICAgICAgICAgY2FzZSAnY2hlY2tsaXN0X29ubHknOlxuICAgICAgICAgICAgICBvdXRwdXREYXRhID0ge1xuICAgICAgICAgICAgICAgIHJlZ3VsYXRpb246IHtcbiAgICAgICAgICAgICAgICAgIGlkOiAocmVzdWx0LnJlZ3VsYXRpb24gYXMgSURhdGFPYmplY3QpPy5pZCxcbiAgICAgICAgICAgICAgICAgIHRpdGxlOiAocmVzdWx0LnJlZ3VsYXRpb24gYXMgSURhdGFPYmplY3QpPy50aXRsZSxcbiAgICAgICAgICAgICAgICAgIGFnZW5jeTogKHJlc3VsdC5yZWd1bGF0aW9uIGFzIElEYXRhT2JqZWN0KT8uYWdlbmN5LFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgY29tcGxpYW5jZUNoZWNrbGlzdDogcmVzdWx0LmNvbXBsaWFuY2VDaGVja2xpc3QsXG4gICAgICAgICAgICAgICAgZGVhZGxpbmVzOiByZXN1bHQuZGVhZGxpbmVzLFxuICAgICAgICAgICAgICAgIGNpdGF0aW9uczogcmVzdWx0LmNpdGF0aW9ucyxcbiAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgICAgIGRlZmF1bHQ6XG4gICAgICAgICAgICAgIG91dHB1dERhdGEgPSByZXN1bHQ7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgcmV0dXJuRGF0YS5wdXNoKHsganNvbjogb3V0cHV0RGF0YSB9KTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIElmIG5vIHJlc3VsdHMsIHJldHVybiBlbXB0eSB3aXRoIG1ldGFkYXRhXG4gICAgICAgIGlmIChyZXN1bHRzLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgIHJldHVybkRhdGEucHVzaCh7XG4gICAgICAgICAgICBqc29uOiB7XG4gICAgICAgICAgICAgIG1lc3NhZ2U6ICdObyByZWd1bGF0aW9ucyBmb3VuZCBtYXRjaGluZyBjcml0ZXJpYScsXG4gICAgICAgICAgICAgIHNlYXJjaFF1ZXJ5LFxuICAgICAgICAgICAgICB0YXNrTW9kZSxcbiAgICAgICAgICAgICAgYWdlbmNpZXMsXG4gICAgICAgICAgICAgIGRhdGVSYW5nZSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgIGlmICh0aGlzLmNvbnRpbnVlT25GYWlsKCkpIHtcbiAgICAgICAgICByZXR1cm5EYXRhLnB1c2goe1xuICAgICAgICAgICAganNvbjoge1xuICAgICAgICAgICAgICBlcnJvcjogKGVycm9yIGFzIEVycm9yKS5tZXNzYWdlLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9KTtcbiAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICB0aHJvdyBlcnJvcjtcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gW3JldHVybkRhdGFdO1xuICB9XG59XG4iXX0=