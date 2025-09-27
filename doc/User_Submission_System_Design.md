# User Submission System Design - MCP Discovery Center

## Overview

This document addresses the design decisions and implementation approach for the user submission system in the MCP Discovery Center. It covers submission permissions, ownership models, and the distinction between user submissions and system-generated entries.

## Core Design Questions

### 1. Submission Permissions Model

**Question**: Should anyone be able to submit MCP servers/clients, or only the owners?

**Recommended Approach**: **Hybrid Model with Ownership Verification**

#### Option A: Open Submission (Current Implementation)
- **Pros**: 
  - Community-driven discovery
  - Faster ecosystem growth
  - Reduces barriers to entry
- **Cons**: 
  - Potential for unauthorized submissions
  - Quality control challenges
  - Ownership disputes

#### Option B: Owner-Only Submission
- **Pros**: 
  - Clear ownership attribution
  - Prevents unauthorized submissions
  - Higher quality control
- **Cons**: 
  - Slower ecosystem growth
  - Requires complex verification
  - May miss community-discovered entries

#### Option C: Open Discovery Model (Recommended)
- **Community Submissions**: Anyone can submit MCP entries
- **Owner Verification**: Optional verification for enhanced credibility
- **System Submissions**: Automated discovery and validation
- **Focus**: Discovery and exposure, not ownership control

### 2. Ownership Attribution

**Question**: Should MCP entries show who submitted them?

**Recommended Approach**: **Yes, with Clear Distinction**

#### Submission Attribution Types:
1. **Original Author**: The developer who created the MCP server/client
2. **Submitter**: The user who submitted the entry to the platform
3. **Maintainer**: The current maintainer (may differ from original author)

#### Display Strategy:
- **Primary Attribution**: Original author/developer
- **Secondary Attribution**: Submitter (if different from author)
- **Verification Badge**: Indicates ownership verification status

## Refined Submission System Design

### User Submission Workflow

#### 1. Submission Types

**A. Owner Submission**
- **Who**: Original developer or authorized maintainer
- **Verification**: GitHub repository ownership verification
- **Process**: Streamlined with auto-approval for verified owners
- **Permissions**: Full edit rights, version management

**B. Community Submission**
- **Who**: Any registered user
- **Verification**: No owner approval required - focus on discovery
- **Process**: Submission → Automated validation → Publication
- **Permissions**: Submitter can update and maintain the entry

**C. System Submission**
- **Who**: Automated discovery system
- **Verification**: Automated validation and quality checks
- **Process**: Discovery → Validation → Publication
- **Permissions**: Community-managed, system-maintained

#### 2. Ownership Verification Process

**GitHub Integration**:
- Verify repository ownership through GitHub API
- Check commit history and contributor status
- Validate email addresses and organization membership
- Issue verification badges based on confidence level

**Verification Levels**:
- **Verified Owner**: Direct repository access confirmed
- **Verified Contributor**: Significant contribution history
- **Community Member**: Registered user with good standing
- **System Generated**: Automated discovery and validation

#### 3. Submission Interface Design

**Submission Form Updates**:
```
┌─────────────────────────────────────────┐
│ Submission Type (Optional)              │
├─────────────────────────────────────────┤
│ ○ I am the owner/maintainer             │
│   └─ Optional: GitHub verification      │
│ ○ I discovered this MCP entry           │
│   └─ Community discovery submission     │
│ ○ I want to add this to the registry    │
│   └─ Open submission process            │
└─────────────────────────────────────────┘
```

**Owner Verification Flow**:
1. User selects "I am the owner/maintainer"
2. System prompts for GitHub repository URL
3. User authorizes GitHub OAuth integration
4. System verifies repository access
5. If verified: Auto-approval path
6. If not verified: Manual review required

### 4. Display and Attribution

#### Entry Header Design
```
┌─────────────────────────────────────────┐
│ MCP Server: Database Connector v2.1.0   │
├─────────────────────────────────────────┤
│ 👤 Author: John Smith (DataFlow Inc.)   │
│ 🏷️  Submitted by: Alice Johnson         │
│ ✅ Verified Owner                       │
│ 📅 Added: Jan 15, 2024                 │
└─────────────────────────────────────────┘
```

#### Attribution Rules:
- **Primary**: Show original author/developer (if available)
- **Secondary**: Show submitter for maintenance/updates
- **Verification**: Display verification status (optional)
- **Timestamps**: Show creation and last updated dates
- **Focus**: Entry quality and functionality over ownership

### 5. Permission and Access Control

#### Verified Owner Permissions (Optional):
- **Enhanced Credibility**: Verified badge and priority in search
- **Direct Updates**: Can update entry information directly
- **Version Management**: Add new versions and deprecate old ones
- **Transfer Maintenance**: Transfer maintenance to other users

#### Submitter/Maintainer Permissions:
- **Full Control**: Edit all aspects of the entry they submitted
- **Community Interaction**: Comment, rate, and review
- **Maintenance**: Keep entry information up-to-date
- **Transfer Maintenance**: Transfer to other community members

#### Community Permissions:
- **View and Search**: Access all published entries
- **Rate and Review**: Provide feedback and ratings
- **Report Issues**: Flag inappropriate or outdated content
- **Suggest Discoveries**: Propose new entries for discovery

### 6. Quality Control and Moderation

#### Automated Validation:
- **Repository Accessibility**: Verify all links are working
- **License Compliance**: Check license compatibility
- **Code Quality**: Basic static analysis
- **Documentation**: Verify documentation completeness

#### Manual Review Process:
- **Content Quality**: Review descriptions and capabilities
- **MCP Compliance**: Ensure adherence to MCP standards
- **Security Assessment**: Basic security review
- **Duplicate Detection**: Prevent duplicate entries
- **Verification**: Optional owner verification for enhanced credibility

#### Community Moderation:
- **User Reports**: Community can flag issues
- **Quality Ratings**: User feedback influences visibility
- **Maintenance Status**: Community can report outdated entries

### 7. Implementation Strategy

#### Phase 1: Open Community Submission
- Implement open submission for all users
- Basic attribution display
- Automated validation and quality checks
- Optional owner verification for enhanced credibility

#### Phase 2: Enhanced Discovery
- Improved automated validation
- Community moderation and quality scoring
- Advanced search and filtering capabilities

#### Phase 3: System Discovery
- Automated discovery of MCP repositories
- AI-powered quality assessment
- Advanced verification and maintenance tracking

### 8. Technical Implementation

#### Database Schema Updates:
```sql
-- Enhanced submission tracking
CREATE TABLE submissions (
  id UUID PRIMARY KEY,
  entry_id UUID REFERENCES mcp_entries(id),
  submitter_id UUID REFERENCES users(id),
  submission_type ENUM('owner', 'community', 'system'),
  verification_status ENUM('pending', 'verified', 'rejected'),
  owner_approval_status ENUM('pending', 'approved', 'rejected'),
  created_at TIMESTAMP,
  approved_at TIMESTAMP
);

-- User verification tracking
CREATE TABLE user_verifications (
  id UUID PRIMARY KEY,
  user_id UUID REFERENCES users(id),
  github_username VARCHAR(255),
  verification_token VARCHAR(255),
  verified_at TIMESTAMP,
  verification_level ENUM('owner', 'contributor', 'community')
);
```

#### API Endpoints:
- `POST /api/submissions` - Create new submission
- `GET /api/submissions/:id/verify` - Verify ownership
- `POST /api/submissions/:id/approve` - Approve community submission
- `GET /api/entries/:id/attribution` - Get attribution information

### 9. User Experience Considerations

#### Clear Communication:
- **Status Indicators**: Clear visual indicators for submission status
- **Progress Tracking**: Real-time updates on submission progress
- **Notification System**: Email and in-app notifications for status changes

#### Conflict Resolution:
- **Duplicate Detection**: Prevent duplicate submissions
- **Ownership Disputes**: Clear process for resolving conflicts
- **Appeal Process**: Mechanism for challenging rejections

#### Privacy and Security:
- **Data Protection**: Secure handling of user information
- **Access Control**: Appropriate permissions for different user types
- **Audit Trail**: Complete history of all changes and approvals

## Recommended Implementation

### Immediate Changes:
1. **Rename**: "Submit" → "Add MCP Entry" or "Discover MCP"
2. **Open Submission**: Remove owner approval requirements
3. **Focus on Discovery**: Emphasize finding and exposing MCP entries
4. **Optional Verification**: GitHub OAuth for enhanced credibility (optional)

### Future Enhancements:
1. **System Discovery**: Automated discovery and validation
2. **Advanced Quality Scoring**: Community-driven quality assessment
3. **Maintenance Tracking**: Better tracking of entry maintenance
4. **Community Moderation**: Enhanced community-driven quality control

## Conclusion

The recommended open discovery approach prioritizes ecosystem growth and MCP exposure over ownership control. By allowing anyone to submit MCP entries while providing optional verification for enhanced credibility, we create a system that maximizes discovery and community participation.

The key is to focus on the primary goal: exposing and discovering MCP servers and clients to benefit the entire ecosystem, rather than controlling who can contribute to this discovery process.
