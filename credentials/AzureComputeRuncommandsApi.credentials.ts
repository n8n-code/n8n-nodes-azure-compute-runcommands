import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureComputeRuncommandsApi implements ICredentialType {
        name = 'N8nDevAzureComputeRuncommandsApi';

        displayName = 'Azure Compute Runcommands API';

        icon: Icon = { light: 'file:../nodes/AzureComputeRuncommands/azure-compute-runcommands.png', dark: 'file:../nodes/AzureComputeRuncommands/azure-compute-runcommands.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Compute Runcommands API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
