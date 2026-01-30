// Класс контакта
class Contact {
    constructor(id, name, phone, email = '', group = '', notes = '', isFavorite = false) {
        this.id = id;
        this.name = name;
        this.phone = phone;
        this.email = email;
        this.group = group;
        this.notes = notes;
        this.isFavorite = isFavorite;
        this.createdAt = new Date().toISOString();
        this.updatedAt = new Date().toISOString();
    }

    update(data) {
        Object.assign(this, data);
        this.updatedAt = new Date().toISOString();
    }

    toggleFavorite() {
        this.isFavorite = !this.isFavorite;
        this.updatedAt = new Date().toISOString();
    }

    getFormattedDate() {
        const date = new Date(this.createdAt);
        return date.toLocaleDateString('ru-RU', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    getInitials() {
        return this.name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .substring(0, 2);
    }
}

// Основной класс приложения
class BeautifulContactBook {
    constructor() {
        this.contacts = [];
        this.filteredContacts = [];
        this.currentContactId = null;
        this.currentView = 'list';
        this.currentFilter = 'all';
        this.searchTerm = '';
        this.currentPage = 1;
        this.contactsPerPage = 10;
        this.sortBy = 'name';
        this.sortOrder = 'asc';
        
        this.init();
    }

    // Инициализация приложения
    async init() {
        await this.loadData();
        this.initElements();
        this.setupEventListeners();
        this.render();
        this.showWelcomeToast();
    }

    // Загрузка данных
    async loadData() {
        try {
            const saved = localStorage.getItem('beautifulContactBook');
            if (saved) {
                const data = JSON.parse(saved);
                this.contacts = data.contacts.map(c => new Contact(
                    c.id, c.name, c.phone, c.email, c.group, c.notes, c.isFavorite
                ));
                this.nextId = data.nextId || this.getNextId();
            } else {
                this.contacts = [];
                this.nextId = 1;
            }
        } catch (error) {
            console.error('Ошибка загрузки:', error);
            this.contacts = [];
            this.nextId = 1;
        }
    }

    // Сохранение данных
    async saveData() {
        try {
            const data = {
                contacts: this.contacts,
                nextId: this.nextId,
                savedAt: new Date().toISOString()
            };
            localStorage.setItem('beautifulContactBook', JSON.stringify(data));
        } catch (error) {
            console.error('Ошибка сохранения:', error);
            this.showToast('Ошибка сохранения данных', 'error');
        }
    }

    // Инициализация DOM элементов
    initElements() {
        // Форма
        this.contactForm = document.getElementById('contactForm');
        this.nameInput = document.getElementById('name');
        this.phoneInput = document.getElementById('phone');
        this.emailInput = document.getElementById('email');
        this.groupSelect = document.getElementById('group');
        this.notesInput = document.getElementById('notes');
        
        // Кнопки формы
        this.addBtn = document.getElementById('addBtn');
        this.updateBtn = document.getElementById('updateBtn');
        this.cancelBtn = document.getElementById('cancelBtn');
        this.clearFormBtn = document.getElementById('clearFormBtn');
        
        // Основные кнопки
        this.addContactBtn = document.getElementById('addContactBtn');
        this.exportBtn = document.getElementById('exportBtn');
        this.importBtn = document.getElementById('importBtn');
        this.addFirstContactBtn = document.getElementById('addFirstContactBtn');
        this.loadDemoBtn = document.getElementById('loadDemoBtn');
        
        // Поиск
        this.searchInput = document.getElementById('searchInput');
        this.clearSearchBtn = document.getElementById('clearSearch');
        
        // Списки
        this.contactsList = document.getElementById('contactsList');
        this.contactsGrid = document.getElementById('contactsGrid');
        this.contactsContainer = document.getElementById('contactsContainer');
        this.emptyState = document.getElementById('emptyState');
    }
  };