import {
  IDataObject,
  IExecuteFunctions,
  INodeExecutionData,
  INodeType,
  INodeTypeDescription,
  NodeOperationError,
} from 'n8n-workflow';

export class RegulatoryIntelligence implements INodeType {
  description: INodeTypeDescription = {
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

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const returnData: INodeExecutionData[] = [];

    // Get credentials
    const credentials = await this.getCredentials('apifyApi');
    const apiToken = credentials.apiToken as string;

    // Actor ID for Regulatory Intelligence API
    const actorId = 'cbVGlwy5MXbo59iKS';

    for (let i = 0; i < items.length; i++) {
      try {
        // Get parameters
        const taskMode = this.getNodeParameter('taskMode', i) as string;
        const searchQuery = this.getNodeParameter('searchQuery', i) as string;
        const agenciesStr = this.getNodeParameter('agencies', i) as string;
        const dateRange = this.getNodeParameter('dateRange', i) as string;
        const maxResults = this.getNodeParameter('maxResults', i) as number;
        const outputFormat = this.getNodeParameter('outputFormat', i) as string;
        const additionalOptions = this.getNodeParameter('additionalOptions', i) as IDataObject;

        // Parse agencies
        const agencies = agenciesStr
          ? agenciesStr.split(',').map((a) => a.trim()).filter(Boolean)
          : [];

        // Build actor input
        const actorInput: IDataObject = {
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

        const runId = runResponse.data?.id;
        const runStatus = runResponse.data?.status;

        if (runStatus !== 'SUCCEEDED') {
          throw new NodeOperationError(
            this.getNode(),
            `Actor run failed with status: ${runStatus}`,
            { itemIndex: i }
          );
        }

        // Get dataset items
        const datasetId = runResponse.data?.defaultDatasetId;
        const datasetResponse = await this.helpers.request({
          method: 'GET',
          url: `https://api.apify.com/v2/datasets/${datasetId}/items`,
          qs: { token: apiToken },
          json: true,
        });

        const results = datasetResponse as IDataObject[];

        // Process each result based on output format
        for (const result of results) {
          let outputData: IDataObject;

          switch (outputFormat) {
            case 'compact':
              outputData = {
                regulation: result.regulation,
                requirements: (result.requirements as IDataObject[])?.slice(0, 5),
                deadlines: result.deadlines,
                agentSummary: result.agentSummary,
                citations: result.citations,
                quality: result.quality,
              };
              break;

            case 'rag_only':
              outputData = {
                regulationId: (result.regulation as IDataObject)?.id,
                title: (result.regulation as IDataObject)?.title,
                chunks: result.chunks,
                langchainMetadata: result.langchainMetadata,
              };
              break;

            case 'checklist_only':
              outputData = {
                regulation: {
                  id: (result.regulation as IDataObject)?.id,
                  title: (result.regulation as IDataObject)?.title,
                  agency: (result.regulation as IDataObject)?.agency,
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
      } catch (error) {
        if (this.continueOnFail()) {
          returnData.push({
            json: {
              error: (error as Error).message,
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
