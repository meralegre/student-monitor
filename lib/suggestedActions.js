export function getSuggestedActions(status) {
  const actions = {
    urgent: [
      'Schedule immediate 1-on-1 session to identify blocking issues',
      'Provide supplementary learning materials and alternative explanations',
      'Check if student needs different learning approach or pace adjustment',
      'Consider peer mentoring or study group assignment'
    ],
    attention: [
      'Send encouraging message with specific study tips for current topic',
      'Suggest office hours or study group sessions',
      'Monitor progress over next 2-3 days for improvement',
      'Provide additional practice exercises for struggling areas'
    ],
    ontrack: [
      'Provide positive feedback to reinforce good habits',
      'Offer optional challenge exercises to maintain engagement',
      'Recognize achievement in class or group setting',
      'Suggest peer mentoring opportunities to help struggling students'
    ]
  };

  return actions[status] || actions.ontrack;
}