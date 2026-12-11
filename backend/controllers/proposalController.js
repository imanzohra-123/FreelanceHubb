const Proposal = require('../models/Proposal');
const notifyN8n = require('../utils/n8n');

// GET /api/proposals/:jobId
exports.getProposalsForJob = async (req, res, next) => {
  try {
    const proposals = await Proposal.find({ jobId: req.params.jobId })
      .populate('freelancerId', 'name email skills profileImage bio');
    res.json({ success: true, proposals });
  } catch (err) { next(err); }
};

// PUT /api/proposals/:id/status — Client accepts or rejects
exports.updateProposalStatus = async (req, res, next) => {
  try {
    const proposal = await Proposal.findById(req.params.id)
      .populate('freelancerId', 'name email')
      .populate('jobId', 'title budget');
    if (!proposal) return res.status(404).json({ success: false, message: 'Proposal not found' });

    proposal.status = req.body.status;
    await proposal.save();

    // Trigger n8n automation (email + Google Sheets log) — fire and forget
    notifyN8n(`proposal_${proposal.status}`, {
      status: proposal.status,
      freelancerName: proposal.freelancerId?.name,
      freelancerEmail: proposal.freelancerId?.email,
      jobTitle: proposal.jobId?.title,
      bidAmount: proposal.bidAmount,
      coverLetter: proposal.coverLetter,
    });

    res.json({ success: true, proposal });
  } catch (err) { next(err); }
};
