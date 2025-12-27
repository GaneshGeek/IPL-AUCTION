// Player Data
const playersData = [
    { id: 1, name: "Virat Kohli", role: "Batsman", basePrice: 15, country: "India", isPurchased: false },
    { id: 2, name: "Rohit Sharma", role: "Batsman", basePrice: 15, country: "India", isPurchased: false },
    { id: 3, name: "Jasprit Bumrah", role: "Bowler", basePrice: 12, country: "India", isPurchased: false },
    { id: 4, name: "KL Rahul", role: "Wicket-keeper", basePrice: 11, country: "India", isPurchased: false },
    { id: 5, name: "Hardik Pandya", role: "All-rounder", basePrice: 11, country: "India", isPurchased: false },
    { id: 6, name: "Ravindra Jadeja", role: "All-rounder", basePrice: 10, country: "India", isPurchased: false },
    { id: 7, name: "MS Dhoni", role: "Wicket-keeper", basePrice: 12, country: "India", isPurchased: false },
    { id: 8, name: "Rishabh Pant", role: "Wicket-keeper", basePrice: 9, country: "India", isPurchased: false },
    { id: 9, name: "Shubman Gill", role: "Batsman", basePrice: 8, country: "India", isPurchased: false },
    { id: 10, name: "Mohammed Shami", role: "Bowler", basePrice: 8, country: "India", isPurchased: false },
    { id: 11, name: "David Warner", role: "Batsman", basePrice: 10, country: "Australia", isPurchased: false },
    { id: 12, name: "Pat Cummins", role: "Bowler", basePrice: 9, country: "Australia", isPurchased: false },
    { id: 13, name: "Glenn Maxwell", role: "All-rounder", basePrice: 9, country: "Australia", isPurchased: false },
    { id: 14, name: "Steve Smith", role: "Batsman", basePrice: 8, country: "Australia", isPurchased: false },
    { id: 15, name: "Mitchell Starc", role: "Bowler", basePrice: 8, country: "Australia", isPurchased: false },
    { id: 16, name: "Ben Stokes", role: "All-rounder", basePrice: 10, country: "England", isPurchased: false },
    { id: 17, name: "Jos Buttler", role: "Wicket-keeper", basePrice: 9, country: "England", isPurchased: false },
    { id: 18, name: "Jofra Archer", role: "Bowler", basePrice: 8, country: "England", isPurchased: false },
    { id: 19, name: "Jonny Bairstow", role: "Batsman", basePrice: 7, country: "England", isPurchased: false },
    { id: 20, name: "Sam Curran", role: "All-rounder", basePrice: 7, country: "England", isPurchased: false },
    { id: 21, name: "Rashid Khan", role: "Bowler", basePrice: 9, country: "Afghanistan", isPurchased: false },
    { id: 22, name: "Kagiso Rabada", role: "Bowler", basePrice: 8, country: "South Africa", isPurchased: false },
    { id: 23, name: "Quinton de Kock", role: "Wicket-keeper", basePrice: 7, country: "South Africa", isPurchased: false },
    { id: 24, name: "Trent Boult", role: "Bowler", basePrice: 7, country: "New Zealand", isPurchased: false },
    { id: 25, name: "Kane Williamson", role: "Batsman", basePrice: 8, country: "New Zealand", isPurchased: false },
];

// Auction State
const auctionState = {
    budget: 100,
    remainingBudget: 100,
    availablePlayers: [...playersData],
    purchasedPlayers: [],
    selectedPlayer: null
};

// Initialize Budget
function initializeBudget(startingAmount) {
    auctionState.budget = startingAmount;
    auctionState.remainingBudget = startingAmount;
    updateBudgetDisplay(startingAmount);
}

// Render Player List
function renderPlayerList(players) {
    const playerListContainer = document.getElementById('player-list');
    playerListContainer.innerHTML = '';

    const availablePlayers = players.filter(player => !player.isPurchased);

    if (availablePlayers.length === 0) {
        playerListContainer.innerHTML = '<p class="no-players">No players available for auction</p>';
        return;
    }

    availablePlayers.forEach(player => {
        const playerCard = document.createElement('div');
        playerCard.className = 'player-card';
        
        const canAfford = auctionState.remainingBudget >= player.basePrice;
        const disabledClass = canAfford ? '' : 'disabled';
        
        playerCard.innerHTML = `
            <div class="player-info">
                <h3 class="player-name">${player.name}</h3>
                <p class="player-role">${player.role}</p>
                <p class="player-country">🌍 ${player.country}</p>
                <p class="player-price">Base Price: ₹${player.basePrice} lakhs</p>
            </div>
            <button class="btn btn-bid ${disabledClass}" 
                    data-player-id="${player.id}" 
                    ${!canAfford ? 'disabled' : ''}>
                ${canAfford ? 'Bid' : 'Insufficient Budget'}
            </button>
        `;
        
        playerListContainer.appendChild(playerCard);
    });

    // Attach event listeners to bid buttons
    document.querySelectorAll('.btn-bid:not(.disabled)').forEach(button => {
        button.addEventListener('click', () => {
            const playerId = parseInt(button.getAttribute('data-player-id'));
            handlePlayerSelect(playerId);
        });
    });
}

// Handle Player Selection
function handlePlayerSelect(playerId) {
    const player = auctionState.availablePlayers.find(p => p.id === playerId);
    if (player && !player.isPurchased) {
        auctionState.selectedPlayer = player;
        showBidInterface(player);
    }
}

// Update Budget Display
function updateBudgetDisplay(remainingBudget) {
    const budgetAmountElement = document.getElementById('budget-amount');
    budgetAmountElement.textContent = `₹${remainingBudget} lakhs`;
    
    // Add visual feedback for low budget
    if (remainingBudget < 20) {
        budgetAmountElement.classList.add('low-budget');
    } else {
        budgetAmountElement.classList.remove('low-budget');
    }
}

// Show Bid Interface
function showBidInterface(player) {
    const modal = document.getElementById('bid-modal');
    const bidPlayerInfo = document.getElementById('bid-player-info');
    const bidAmountInput = document.getElementById('bid-amount');
    const errorMessage = document.getElementById('error-message');
    
    // Display player information
    bidPlayerInfo.innerHTML = `
        <p><strong>${player.name}</strong></p>
        <p>Role: ${player.role} | Country: ${player.country}</p>
        <p class="base-price-hint">Base Price: ₹${player.basePrice} lakhs</p>
        <p class="budget-hint">Your Budget: ₹${auctionState.remainingBudget} lakhs</p>
    `;
    
    // Clear previous input and errors
    bidAmountInput.value = '';
    errorMessage.classList.add('hidden');
    errorMessage.textContent = '';
    
    // Show modal
    modal.classList.remove('hidden');
    bidAmountInput.focus();
}

// Validate Bid
function validateBid(bidAmount, basePrice, remainingBudget) {
    // Check if bid is a valid number
    if (isNaN(bidAmount) || bidAmount === null || bidAmount === '') {
        return {
            isValid: false,
            errorMessage: 'Please enter a valid number'
        };
    }
    
    // Check if bid is less than base price
    if (bidAmount < basePrice) {
        return {
            isValid: false,
            errorMessage: `Bid must be at least ₹${basePrice} lakhs`
        };
    }
    
    // Check if bid exceeds remaining budget
    if (bidAmount > remainingBudget) {
        return {
            isValid: false,
            errorMessage: `Insufficient budget. You have ₹${remainingBudget} lakhs remaining`
        };
    }
    
    return {
        isValid: true,
        errorMessage: null
    };
}

// Process Bid
function processBid(player, bidAmount) {
    const validation = validateBid(bidAmount, player.basePrice, auctionState.remainingBudget);
    
    if (!validation.isValid) {
        // Show error message
        showError(validation.errorMessage);
        return;
    }
    
    // Update state
    player.isPurchased = true;
    auctionState.remainingBudget -= bidAmount;
    
    const purchasedPlayer = {
        id: player.id,
        name: player.name,
        role: player.role,
        country: player.country,
        purchasePrice: bidAmount
    };
    
    auctionState.purchasedPlayers.push(purchasedPlayer);
    
    // Update displays
    updateBudgetDisplay(auctionState.remainingBudget);
    renderPlayerList(auctionState.availablePlayers);
    renderTeam(auctionState.purchasedPlayers);
    
    // Close modal and show success
    closeBidModal();
    showSuccess(`Successfully purchased ${player.name} for ₹${bidAmount} lakhs!`);
    
    // Check if budget is exhausted
    if (auctionState.remainingBudget === 0) {
        showSuccess('Budget exhausted. Auction complete!');
    }
}

// Show Error Message
function showError(message) {
    const errorElement = document.getElementById('error-message');
    errorElement.textContent = message;
    errorElement.classList.remove('hidden');
}

// Show Success Message
function showSuccess(message) {
    const successElement = document.getElementById('success-message');
    successElement.textContent = message;
    successElement.classList.remove('hidden');
    
    setTimeout(() => {
        successElement.classList.add('hidden');
    }, 3000);
}

// Close Bid Modal
function closeBidModal() {
    const modal = document.getElementById('bid-modal');
    modal.classList.add('hidden');
    auctionState.selectedPlayer = null;
}

// Render Team
function renderTeam(purchasedPlayers) {
    const teamListContainer = document.getElementById('team-list');
    teamListContainer.innerHTML = '';
    
    if (purchasedPlayers.length === 0) {
        teamListContainer.innerHTML = '<p class="no-players">No players purchased yet</p>';
        return;
    }
    
    purchasedPlayers.forEach(player => {
        const teamPlayerCard = document.createElement('div');
        teamPlayerCard.className = 'team-player-card';
        
        teamPlayerCard.innerHTML = `
            <div class="team-player-info">
                <h4 class="team-player-name">${player.name}</h4>
                <p class="team-player-role">${player.role}</p>
                <p class="team-player-price">Purchased: ₹${player.purchasePrice} lakhs</p>
            </div>
        `;
        
        teamListContainer.appendChild(teamPlayerCard);
    });
    
    updateTeamStats();
}

// Update Team Stats
function updateTeamStats() {
    const teamCountElement = document.getElementById('team-count');
    const totalSpentElement = document.getElementById('total-spent');
    
    const totalPlayers = auctionState.purchasedPlayers.length;
    const totalSpent = auctionState.purchasedPlayers.reduce((sum, player) => sum + player.purchasePrice, 0);
    
    teamCountElement.textContent = totalPlayers;
    totalSpentElement.textContent = `₹${totalSpent} lakhs`;
}

// Initialize App
function initializeApp() {
    // Initialize budget
    initializeBudget(100);
    
    // Render initial displays
    renderPlayerList(auctionState.availablePlayers);
    renderTeam(auctionState.purchasedPlayers);
    
    // Set up event listeners for modal buttons
    const confirmBidBtn = document.getElementById('confirm-bid-btn');
    const cancelBidBtn = document.getElementById('cancel-bid-btn');
    const bidAmountInput = document.getElementById('bid-amount');
    
    confirmBidBtn.addEventListener('click', () => {
        if (auctionState.selectedPlayer) {
            const bidAmount = parseFloat(bidAmountInput.value);
            processBid(auctionState.selectedPlayer, bidAmount);
        }
    });
    
    cancelBidBtn.addEventListener('click', () => {
        closeBidModal();
    });
    
    // Allow Enter key to submit bid
    bidAmountInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && auctionState.selectedPlayer) {
            const bidAmount = parseFloat(bidAmountInput.value);
            processBid(auctionState.selectedPlayer, bidAmount);
        }
    });
    
    // Close modal when clicking outside
    const modal = document.getElementById('bid-modal');
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeBidModal();
        }
    });
}

// Start the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeApp);
