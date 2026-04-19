import Ticket from '../models/Ticket.js';
import User from '../models/User.js';

const ACTIVE_STATUSES = ['OPEN', 'IN_PROGRESS'];

export const normalizeSkillTags = (skills = []) => {
  if (!Array.isArray(skills)) {
    return [];
  }

  const normalized = skills
    .map((skill) => String(skill || '').trim().toLowerCase())
    .filter(Boolean);

  return [...new Set(normalized)];
};

export const findBestAgentForTicket = async (requiredSkills = []) => {
  const normalizedSkills = normalizeSkillTags(requiredSkills);

  const agentQuery = { role: 'AGENT' };
  if (normalizedSkills.length > 0) {
    agentQuery.skillTags = { $all: normalizedSkills };
  }

  const candidateAgents = await User.find(agentQuery).select('_id name email');
  if (candidateAgents.length === 0) {
    return null;
  }

  const candidateIds = candidateAgents.map((agent) => agent._id);

  const workloads = await Ticket.aggregate([
    {
      $match: {
        assignedAgentId: { $in: candidateIds },
        status: { $in: ACTIVE_STATUSES },
      },
    },
    {
      $group: {
        _id: '$assignedAgentId',
        activeCount: { $sum: 1 },
      },
    },
  ]);

  const workloadMap = new Map(workloads.map((entry) => [String(entry._id), entry.activeCount]));

  const ranked = candidateAgents
    .map((agent) => ({
      agent,
      activeCount: workloadMap.get(String(agent._id)) || 0,
    }))
    .sort((a, b) => {
      if (a.activeCount !== b.activeCount) {
        return a.activeCount - b.activeCount;
      }
      return String(a.agent._id).localeCompare(String(b.agent._id));
    });

  return ranked[0]?.agent || null;
};
