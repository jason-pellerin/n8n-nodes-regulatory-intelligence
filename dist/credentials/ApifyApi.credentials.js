"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ApifyApi = void 0;
class ApifyApi {
    constructor() {
        this.name = 'apifyApi';
        this.displayName = 'Apify API';
        this.documentationUrl = 'https://docs.apify.com/platform/integrations/api';
        this.properties = [
            {
                displayName: 'API Token',
                name: 'apiToken',
                type: 'string',
                typeOptions: {
                    password: true,
                },
                default: '',
                required: true,
                description: 'Your Apify API token. Find it at https://console.apify.com/account/integrations',
            },
        ];
        this.authenticate = {
            type: 'generic',
            properties: {
                qs: {
                    token: '={{$credentials.apiToken}}',
                },
            },
        };
        this.test = {
            request: {
                baseURL: 'https://api.apify.com/v2',
                url: '/users/me',
            },
        };
    }
}
exports.ApifyApi = ApifyApi;
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiQXBpZnlBcGkuY3JlZGVudGlhbHMuanMiLCJzb3VyY2VSb290IjoiIiwic291cmNlcyI6WyIuLi8uLi9jcmVkZW50aWFscy9BcGlmeUFwaS5jcmVkZW50aWFscy50cyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiOzs7QUFPQSxNQUFhLFFBQVE7SUFBckI7UUFDRSxTQUFJLEdBQUcsVUFBVSxDQUFDO1FBQ2xCLGdCQUFXLEdBQUcsV0FBVyxDQUFDO1FBQzFCLHFCQUFnQixHQUFHLGtEQUFrRCxDQUFDO1FBQ3RFLGVBQVUsR0FBc0I7WUFDOUI7Z0JBQ0UsV0FBVyxFQUFFLFdBQVc7Z0JBQ3hCLElBQUksRUFBRSxVQUFVO2dCQUNoQixJQUFJLEVBQUUsUUFBUTtnQkFDZCxXQUFXLEVBQUU7b0JBQ1gsUUFBUSxFQUFFLElBQUk7aUJBQ2Y7Z0JBQ0QsT0FBTyxFQUFFLEVBQUU7Z0JBQ1gsUUFBUSxFQUFFLElBQUk7Z0JBQ2QsV0FBVyxFQUFFLGlGQUFpRjthQUMvRjtTQUNGLENBQUM7UUFFRixpQkFBWSxHQUF5QjtZQUNuQyxJQUFJLEVBQUUsU0FBUztZQUNmLFVBQVUsRUFBRTtnQkFDVixFQUFFLEVBQUU7b0JBQ0YsS0FBSyxFQUFFLDRCQUE0QjtpQkFDcEM7YUFDRjtTQUNGLENBQUM7UUFFRixTQUFJLEdBQTJCO1lBQzdCLE9BQU8sRUFBRTtnQkFDUCxPQUFPLEVBQUUsMEJBQTBCO2dCQUNuQyxHQUFHLEVBQUUsV0FBVzthQUNqQjtTQUNGLENBQUM7SUFDSixDQUFDO0NBQUE7QUFqQ0QsNEJBaUNDIiwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHtcbiAgSUF1dGhlbnRpY2F0ZUdlbmVyaWMsXG4gIElDcmVkZW50aWFsVGVzdFJlcXVlc3QsXG4gIElDcmVkZW50aWFsVHlwZSxcbiAgSU5vZGVQcm9wZXJ0aWVzLFxufSBmcm9tICduOG4td29ya2Zsb3cnO1xuXG5leHBvcnQgY2xhc3MgQXBpZnlBcGkgaW1wbGVtZW50cyBJQ3JlZGVudGlhbFR5cGUge1xuICBuYW1lID0gJ2FwaWZ5QXBpJztcbiAgZGlzcGxheU5hbWUgPSAnQXBpZnkgQVBJJztcbiAgZG9jdW1lbnRhdGlvblVybCA9ICdodHRwczovL2RvY3MuYXBpZnkuY29tL3BsYXRmb3JtL2ludGVncmF0aW9ucy9hcGknO1xuICBwcm9wZXJ0aWVzOiBJTm9kZVByb3BlcnRpZXNbXSA9IFtcbiAgICB7XG4gICAgICBkaXNwbGF5TmFtZTogJ0FQSSBUb2tlbicsXG4gICAgICBuYW1lOiAnYXBpVG9rZW4nLFxuICAgICAgdHlwZTogJ3N0cmluZycsXG4gICAgICB0eXBlT3B0aW9uczoge1xuICAgICAgICBwYXNzd29yZDogdHJ1ZSxcbiAgICAgIH0sXG4gICAgICBkZWZhdWx0OiAnJyxcbiAgICAgIHJlcXVpcmVkOiB0cnVlLFxuICAgICAgZGVzY3JpcHRpb246ICdZb3VyIEFwaWZ5IEFQSSB0b2tlbi4gRmluZCBpdCBhdCBodHRwczovL2NvbnNvbGUuYXBpZnkuY29tL2FjY291bnQvaW50ZWdyYXRpb25zJyxcbiAgICB9LFxuICBdO1xuXG4gIGF1dGhlbnRpY2F0ZTogSUF1dGhlbnRpY2F0ZUdlbmVyaWMgPSB7XG4gICAgdHlwZTogJ2dlbmVyaWMnLFxuICAgIHByb3BlcnRpZXM6IHtcbiAgICAgIHFzOiB7XG4gICAgICAgIHRva2VuOiAnPXt7JGNyZWRlbnRpYWxzLmFwaVRva2VufX0nLFxuICAgICAgfSxcbiAgICB9LFxuICB9O1xuXG4gIHRlc3Q6IElDcmVkZW50aWFsVGVzdFJlcXVlc3QgPSB7XG4gICAgcmVxdWVzdDoge1xuICAgICAgYmFzZVVSTDogJ2h0dHBzOi8vYXBpLmFwaWZ5LmNvbS92MicsXG4gICAgICB1cmw6ICcvdXNlcnMvbWUnLFxuICAgIH0sXG4gIH07XG59XG4iXX0=